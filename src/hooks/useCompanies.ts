import useRequest from "@/hooks/useRequest";
import {
	BatchActivationData,
	CompanyFormData,
	RepresentativeFormData,
	ReserveNumbersData,
} from "@/schemas/company.schema";
import { CompanyDetails, CompanyMsisdn } from "@/types/company.types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

export const useCompanies = (companyId?: number) => {
	const queryClient = useQueryClient();
	const request = useRequest();
	const navigate = useNavigate();

	const {
		data: companies,
		isLoading: isLoadingCompanies,
		refetch: refetchCompanies,
	} = useQuery({
		queryKey: ["companies"],
		queryFn: async () => {
			const response = await request.get("/company/all");
			return response.data;
		},
	});

	const { data: company, isLoading: isLoadingCompany } = useQuery<CompanyDetails>({
		queryKey: ["company", companyId],
		queryFn: async () => {
			const response = await request.get("/company", {
				params: { companyId },
			});
			return response.data.data;
		},
		enabled: !!companyId,
	});

	const { mutate: createCompany, isPending: isCreatingCompany } = useMutation({
		mutationFn: async (formData: FormData) => {
			const response = await request.post("/company", formData, {
				headers: {
					"Content-Type": "multipart/form-data",
				},
			});
			return response.data;
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["companies"] });
			navigate("/companies");
		},
	});

	const { mutate: updateCompany, isPending: isUpdatingCompany } = useMutation({
		mutationFn: async ({ id, data }: { id: number; data: Partial<CompanyFormData> }) => {
			const formData = new FormData();

			if (data.files) {
				const fileFieldMapping = {
					certificateOfIncorporation: "CertificateOfIncorporation",
					tradingLicense: "TradingLicense",
					requestLetter: "RequestLetter",
					companyForm7: "CompanyForm7",
					companyForm18: "CompanyForm18",
				};

				Object.entries(data.files).forEach(([key, file]) => {
					if (file && key in fileFieldMapping) {
						const apiFieldName = fileFieldMapping[key as keyof typeof fileFieldMapping];
						formData.append(`Files.${apiFieldName}`, file);
					}
				});
			}

			// Build query parameters
			const queryParams = new URLSearchParams();

			if (data.companyName) queryParams.append("CompanyName", data.companyName);
			if (data.emailAddress) queryParams.append("EmailAddress", data.emailAddress);
			if (data.phoneNumber) queryParams.append("PhoneNumber", data.phoneNumber);
			if (data.websiteUrl) queryParams.append("WebsiteUrl", data.websiteUrl);
			if (data.typeOfBusiness) queryParams.append("TypeOfBusiness", data.typeOfBusiness);
			if (data.industrySector) queryParams.append("IndustrySector", data.industrySector);
			if (data.tinNumber) queryParams.append("TinNumber", data.tinNumber);
			if (data.dateOfRegistration)
				queryParams.append("DateOfRegistration", data.dateOfRegistration);
			if (data.countryOfIncorporation)
				queryParams.append("CountryOfIncorporation", data.countryOfIncorporation);
			if (data.physicalAddress) queryParams.append("PhysicalAddress", data.physicalAddress);

			const response = await request.patch(
				`/company/update/${id}?${queryParams.toString()}`,
				formData,
				{
					headers: {
						"Content-Type": "multipart/form-data",
					},
				}
			);
			return response.data;
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["companies"] });
			queryClient.invalidateQueries({ queryKey: ["company", companyId] });
		},
	});

	const { mutate: addRepresentative, isPending: isAddingRepresentative } = useMutation({
		mutationFn: async ({ id, data }: { id: number; data: RepresentativeFormData }) => {
			const response = await request.post(`/company/representative/${id}`, data);
			return response.data;
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["company", companyId] });
		},
	});

	const { mutate: reserveNumbers, isPending: isReservingNumbers } = useMutation({
		mutationFn: async ({ id, data }: { id: number; data: ReserveNumbersData }) => {
			const response = await request.patch("/company/reserve-company-numbers", {
				...data,
				companyId: id,
			});
			return response.data;
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["company", companyId] });
		},
	});

	const { mutate: batchActivation, isPending: isBatchActivating } = useMutation({
		mutationFn: async (data: BatchActivationData) => {
			const response = await request.post("/company/batch-activation", data);
			return response.data;
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["company", companyId] });
		},
	});

	const { mutate: exportCompanyNumbers, isPending: isExportingNumbers } = useMutation({
		mutationFn: async ({ companyId }: { companyId: number; format?: "csv" }) => {
			const response = await request.get(`/company/export?id=${companyId}`, {
				responseType: "blob",
			});
			return response.data;
		},
		onSuccess: (data, variables) => {
			// Create download link for the exported file
			const url = window.URL.createObjectURL(new Blob([data]));
			const link = document.createElement("a");
			link.href = url;
			link.setAttribute(
				"download",
				`company-numbers-${variables.companyId}.${variables.format || "csv"}`
			);
			document.body.appendChild(link);
			link.click();
			link.remove();
			window.URL.revokeObjectURL(url);
		},
	});

	const { mutate: exportAllCompanyNumbers, isPending: isExportingAllCompanyNumbers } =
		useMutation({
			mutationFn: async () => {
				const response = await request.get("/company/export", {
					responseType: "blob",
				});
				return response.data;
			},
			onSuccess: (data) => {
				const url = window.URL.createObjectURL(new Blob([data]));
				const link = document.createElement("a");
				link.href = url;
				link.setAttribute("download", `all-company-numbers.csv`);
				link.setAttribute("target", "_blank");
				document.body.appendChild(link);
				link.click();
				link.remove();
				window.URL.revokeObjectURL(url);
			},
		});

	const { data: availableMsisdns, isLoading: isLoadingMsisdns } = useQuery({
		queryKey: ["availableMsisdns", companyId],
		queryFn: async () => {
			const response = await request.get(`/company/available-msisdns/${companyId}`);
			return response.data;
		},
		enabled: !!companyId,
	});

	const { data: companyMsisdns, isLoading: isLoadingCompanyMsisdns } = useQuery<CompanyMsisdn[]>({
		queryKey: ["companyMsisdns", companyId],
		queryFn: async () => {
			const response = await request.get("/company/msisdns", {
				params: { companyId },
			});
			return response.data.data;
		},
		enabled: !!companyId,
	});

	const checkIccidRange = async (startRange: string, endRange: string) => {
		const response = await request.get("/company/check-iccid-range", {
			params: { startRange, endRange },
		});
		return response.data;
	};

	return {
		// Data
		companies,
		company,
		availableMsisdns,
		companyMsisdns,
		isLoadingCompanies,
		isLoadingCompany,
		isLoadingMsisdns,
		isLoadingCompanyMsisdns,
		refetchCompanies,
		// Mutations
		createCompany,
		updateCompany,
		addRepresentative,
		reserveNumbers,
		batchActivation,
		exportCompanyNumbers,
		exportAllCompanyNumbers,
		// Loading states
		isCreatingCompany,
		isUpdatingCompany,
		isAddingRepresentative,
		isReservingNumbers,
		isBatchActivating,
		isExportingNumbers,
		isExportingAllCompanyNumbers,
		// Utility functions
		checkIccidRange,
	};
};
