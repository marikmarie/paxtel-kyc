import useRequest from "@/hooks/useRequest";
import {
	BatchActivationData,
	CompanyApiPayload,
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
		mutationFn: async (data: CompanyApiPayload) => {
			const formData = new FormData();
			formData.append("CompanyName", data.CompanyName);
			formData.append("EmailAddress", data.EmailAddress);
			formData.append("PhoneNumber", data.PhoneNumber);
			formData.append("TypeOfBusiness", data.TypeOfBusiness);
			formData.append("IndustrySector", data.IndustrySector);
			formData.append("TinNumber", data.TinNumber);
			formData.append("DateOfRegistration", data.DateOfRegistration);
			formData.append("CountryOfIncorporation", data.CountryOfIncorporation);
			formData.append("PhysicalAddress", data.PhysicalAddress);
			if (data.WebsiteUrl) formData.append("WebsiteUrl", data.WebsiteUrl);

			if (data.Files) {
				if (data.Files.CertificateOfIncorporation)
					formData.append(
						"Files.CertificateOfIncorporation",
						data.Files.CertificateOfIncorporation
					);
				if (data.Files.TradingLicense)
					formData.append("Files.TradingLicense", data.Files.TradingLicense);
				if (data.Files.RequestLetter)
					formData.append("Files.RequestLetter", data.Files.RequestLetter);
				if (data.Files.CompanyForm7)
					formData.append("Files.CompanyForm7", data.Files.CompanyForm7);
				if (data.Files.CompanyForm18)
					formData.append("Files.CompanyForm18", data.Files.CompanyForm18);
			}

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
				Object.entries(data.files).forEach(([key, file]) => {
					if (file) formData.append(`Files.${key}`, file);
				});
			}

			const queryParams = {
				Id: id,
				CompanyName: data.companyName,
				EmailAddress: data.emailAddress,
				PhoneNumber: data.phoneNumber,
				WebsiteUrl: data.websiteUrl,
				TypeOfBusiness: data.typeOfBusiness,
				IndustrySector: data.industrySector,
				TinNumber: data.tinNumber,
				DateOfRegistration: data.dateOfRegistration,
				CountryOfIncorporation: data.countryOfIncorporation,
				PhysicalAddress: data.physicalAddress,
			};

			const response = await request.put("/company/update", formData, {
				params: queryParams,
				headers: {
					"Content-Type": "multipart/form-data",
				},
			});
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

		// Loading states
		isCreatingCompany,
		isUpdatingCompany,
		isAddingRepresentative,
		isReservingNumbers,
		isBatchActivating,

		// Utility functions
		checkIccidRange,
	};
};
