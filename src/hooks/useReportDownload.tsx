import { useMutation } from "@tanstack/react-query";
import { AxiosError, AxiosResponse } from "axios";
import { format } from "date-fns";
import { toast } from "sonner";
import useRequest from "./useRequest";

interface FilterOptions {
	startDate: string | null;
	endDate: string | null;
	AgentName: string | null;
	UserId: string | null;
	Nationality: string | null;
	sex: "F" | "M" | null;
	idType: "National Id" | "Refugee Id" | "Passport" | null;
	registrationType: string;
	searchId?: number;
	searchSurname?: string;
	searchGivenName?: string;
	searchIdNumber?: string;
	searchMsisdn?: string;
}

const DOWNLOAD_CONFIG = {
	responseType: "blob" as const,
	headers: {
		"Content-Type": "text/csv",
		Accept: "application/octet-stream",
	},
};

export function useDownloadReport() {
	const request = useRequest();

	const handleDownloadSuccess = (response: AxiosResponse) => {
		toast.success("Report downloading...");

		const { data } = response;
		const blob = new Blob([data], { type: "text/csv" });
		const url = URL.createObjectURL(blob);

		downloadFile(url, "subscriber_report.csv");
	};

	const handleDownloadError = (error: AxiosError) => {
		const errorMessage = error.response?.data
			? JSON.stringify(error.response.data)
			: "Failed to download report";

		toast.error(errorMessage);
	};

	const downloadFile = (url: string, filename: string) => {
		const link = document.createElement("a");
		link.href = url;
		link.download = filename;
		document.body.appendChild(link);
		link.click();
		document.body.removeChild(link);
		setTimeout(() => URL.revokeObjectURL(url), 100);
	};

	const buildFilterParams = (filterOptions: FilterOptions) => {
		const params = new URLSearchParams();
		const filterEntries = Object.entries(filterOptions);

		filterEntries.forEach(([key, value]) => {
			// Always include UserId if it exists, regardless of other filters
			if (value) {
				if (key === "UserId") {
					params.append("UserId", value);
				} else if (
					key === "searchId" ||
					key === "searchSurname" ||
					key === "searchGivenName" ||
					key === "searchIdNumber" ||
					key === "searchMsisdn"
				) {
					// Handle search parameters
					const paramKey =
						key === "searchId"
							? "SearchId"
							: key === "searchSurname"
							? "SearchSurname"
							: key === "searchGivenName"
							? "SearchGivenName"
							: key === "searchIdNumber"
							? "SearchIdNumber"
							: "SearchMsisdn";
					params.append(paramKey, value.toString());
				} else if (key === "startDate") {
					params.append("StartDate", format(value, "yyyy-MM-dd"));
				} else if (key === "endDate") {
					params.append("EndDate", format(value, "yyyy-MM-dd"));
				} else {
					const paramKey = key === "registrationType" ? "RegistrationType" : key;
					params.append(paramKey, value);
				}
			}
		});

		// Ensure UserId is included in the URL even if no other filters are active
		if (filterOptions.UserId && !params.has("UserId")) {
			params.append("UserId", filterOptions.UserId);
		}

		return params.toString();
	};

	const downloadAll = useMutation({
		mutationFn: () => request.get("/reports/subscriber_csv", DOWNLOAD_CONFIG),
		onSuccess: handleDownloadSuccess,
		onError: handleDownloadError,
	});

	const downloadFiltered = useMutation({
		mutationFn: (filterOptions: FilterOptions) => {
			const params = buildFilterParams(filterOptions);
			return request.get(`/reports/filters?${params}`, DOWNLOAD_CONFIG);
		},
		onSuccess: handleDownloadSuccess,
		onError: handleDownloadError,
	});

	return { downloadAll, downloadFiltered };
}
