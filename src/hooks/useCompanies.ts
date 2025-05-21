import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
    CompanyFormData,
    RepresentativeFormData,
    ReserveNumbersData,
    BatchActivationData,
} from "@/schemas/company.schema";
import useRequest from '@/hooks/useRequest';
import { CompanyDetails, CompanyMsisdn } from '@/types/company.types';
import { useNavigate } from "react-router-dom";
export const useCompanies = ( companyId?: number ) => {
    const queryClient = useQueryClient();
    const request = useRequest();
    const navigate = useNavigate();

    // Fetch all companies
    const { data: companies, isLoading: isLoadingCompanies, refetch: refetchCompanies } = useQuery( {
        queryKey: ["companies"],
        queryFn: async () => {
            const response = await request.get( "/company/all" );
            return response.data;
        },
    } );

    // Fetch single company
    const { data: company, isLoading: isLoadingCompany } = useQuery<CompanyDetails>( {
        queryKey: ["company", companyId],
        queryFn: async () => {
            const response = await request.get( "/company", {
                params: { companyId }
            } );
            return response.data.data;
        },
        enabled: !!companyId,
    } );

    // Create company
    const { mutate: createCompany, isPending: isCreatingCompany } = useMutation( {
        mutationFn: async ( data: CompanyFormData ) => {
            const response = await request.post( "/company", data );
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries( { queryKey: ["companies"] } );
            navigate( "/companies" );
        },
    } );

    // Update company
    const { mutate: updateCompany, isPending: isUpdatingCompany } = useMutation( {
        mutationFn: async ( { id, data }: { id: number; data: Partial<CompanyFormData> } ) => {
            const formData = new FormData();

            // Append file data if present
            if ( data.files ) {
                Object.entries( data.files ).forEach( ( [key, file] ) => {
                    if ( file ) formData.append( `Files.${key}`, file );
                } );
            }

            // Append other fields as query parameters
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

            const response = await request.put( "/company/update", formData, {
                params: queryParams,
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            } );
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries( { queryKey: ["companies"] } );
            queryClient.invalidateQueries( { queryKey: ["company", companyId] } );
        },
    } );

    // Add representative
    const { mutate: addRepresentative, isPending: isAddingRepresentative } = useMutation( {
        mutationFn: async ( { id, data }: { id: number; data: RepresentativeFormData } ) => {
            const response = await request.post( `/company/representative/${id}`, data );
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries( { queryKey: ["company", companyId] } );
        },
    } );

    // Reserve numbers
    const { mutate: reserveNumbers, isPending: isReservingNumbers } = useMutation( {
        mutationFn: async ( { id, data }: { id: number; data: ReserveNumbersData } ) => {
            const response = await request.patch( "/company/reserve-company-numbers", {
                ...data,
                companyId: id
            } );
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries( { queryKey: ["company", companyId] } );
        },
    } );

    // Batch activation
    const { mutate: batchActivation, isPending: isBatchActivating } = useMutation( {
        mutationFn: async ( data: BatchActivationData ) => {
            const response = await request.post( "/company/batch-activation", data );
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries( { queryKey: ["company", companyId] } );
        },
    } );

    // Get available MSISDNs
    const { data: availableMsisdns, isLoading: isLoadingMsisdns } = useQuery( {
        queryKey: ["availableMsisdns", companyId],
        queryFn: async () => {
            const response = await request.get( `/company/available-msisdns/${companyId}` );
            return response.data;
        },
        enabled: !!companyId,
    } );

    // Get company MSISDNs
    const { data: companyMsisdns, isLoading: isLoadingCompanyMsisdns } = useQuery<CompanyMsisdn[]>( {
        queryKey: ["companyMsisdns", companyId],
        queryFn: async () => {
            const response = await request.get( "/company/msisdns", {
                params: { companyId }
            } );
            return response.data.data;
        },
        enabled: !!companyId,
    } );

    // Check ICCID range
    const checkIccidRange = async ( startRange: string, endRange: string ) => {
        const response = await request.get(
            "/company/check-iccid-range",
            {
                params: { startRange, endRange }
            }
        );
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
