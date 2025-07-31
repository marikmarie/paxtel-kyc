import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import useRequest from "./useRequest";
import { toast } from "sonner";
import { SalesAgentsData, SubscriberDataDto } from '@/hooks/types';
import { useNavigate } from "react-router-dom";

export interface Distributor {
    id: number;
    distributorId: number;
    msisdn: string;
    firstName: string;
    lastName: string;
    emailAddress: string;
    idNumber: string;
    businessName: string | null;
    tinNumber: string | null;
    location: {
        district: string | null;
        county: string | null;
        subcounty: string | null;
        parish: string | null;
        village: string | null;
    };
    documents: {
        NationalId?: string;
        CompanyForm20?: string;
        TradingLicense?: string;
        BusinessOwnerPhoto?: string;
        CertificateOfIncorporation?: string;
        TaxRegistrationCertificate?: string;
        DirectorNationalId?: string;
    };
    createdAt: string;
    updatedAt: string;
}

export interface DistributorFormData {
    FirstName: string;
    LastName: string;
    PaxtelMasterNumber: string;
    EmailAddress: string;
    BusinessName: string;
    TinNumber?: string;
    IdNumber: string;
    Location?: {
        District?: string;
        County?: string;
        Subcounty?: string;
        Parish?: string;
        Village?: string;
    };
    CertificateOfIncorporation: File;
    TradingLicense: File;
    CompanyForm20: File;
    BusinessOwnerPhoto: File;
    TaxRegistrationCertificate: File;
    DirectorNationalId: File;
}

export interface DistributorResponse {
    status: number;
    message: string;
    data: Distributor[];
}

export interface SalesAgentsSummary {
    salesAgentsData: SalesAgentsData[];
    totalAgentsThisMonth: number;
    totalAgentsThisWeek: number;
    totalAgentsToday: number;
    totalSalesAgents: number;
}

export interface SubscribersSummary {
    subscriberDto: SubscriberDataDto[];
    totalMonthly: number;
    totalWeekly: number;
    totalDaily: number;
    totalSubscribers: number;
}

export interface DistributorReportData {
    salesAgentsSummary: SalesAgentsSummary;
    subscribersSummary: SubscribersSummary;
}

export interface DistributorReportResponse {
    status: number;
    message: string;
    data: DistributorReportData;
}

export interface AgentPerformanceResponse {
    status: number;
    message: string;
    data: DistributorReportData;
}

export interface DistributorDetailsResponse {
    status: number;
    message: string;
    data: Distributor;
}

export const useDistributors = ( distributorId?: string ) => {
    const queryClient = useQueryClient();
    const request = useRequest();
    const navigate = useNavigate();

    const {
        data: distributors,
        isLoading: isLoadingDistributors,
        refetch: refetchDistributors,
    } = useQuery<DistributorResponse>( {
        queryKey: ["distributors"],
        queryFn: async () => {
            const response = await request.get( "/distributors" );
            return response.data;
        },
    } );

    // New query for individual distributor details
    const {
        data: distributorDetails,
        isLoading: isLoadingDistributorDetails,
        refetch: refetchDistributorDetails,
    } = useQuery<DistributorDetailsResponse>( {
        queryKey: ["distributor-details", distributorId],
        queryFn: async () => {
            if ( !distributorId ) {
                throw new Error( "Distributor ID is required" );
            }
            const response = await request.get( `/distributors/${distributorId}` );
            return response.data;
        },
        enabled: !!distributorId,
    } );

    const {
        data: distributorReport,
        isLoading: isLoadingReport,
        refetch: refetchReport,
    } = useQuery<DistributorReportResponse>( {
        queryKey: ["distributor-report", distributorId],
        queryFn: async () => {
            if ( !distributorId ) {
                throw new Error( "Distributor ID is required" );
            }
            const response = await request.get( `/distributors/report/${distributorId}` );
            return response.data;
        },
        enabled: !!distributorId,
    } );

    const {
        data: agentPerformance,
        isLoading: isLoadingAgentPerformance,
        refetch: refetchAgentPerformance,
    } = useQuery<AgentPerformanceResponse>( {
        queryKey: ["distributor-agent-performance", distributorId],
        queryFn: async () => {
            if ( !distributorId ) {
                throw new Error( "Distributor ID is required" );
            }
            const response = await request.get( `/distributors/report/agent-perfomance/${distributorId}` );
            return response.data;
        },
        enabled: !!distributorId,
    } );

    const { mutate: createDistributor, isPending: isCreatingDistributor } = useMutation<
        DistributorResponse,
        Error,
        DistributorFormData
    >( {
        mutationFn: async ( formData: DistributorFormData ) => {
            const formDataToSend = new FormData();

            formDataToSend.append( "FirstName", formData.FirstName );
            formDataToSend.append( "LastName", formData.LastName );
            formDataToSend.append( "PaxtelMasterNumber", formData.PaxtelMasterNumber );
            formDataToSend.append( "EmailAddress", formData.EmailAddress );
            formDataToSend.append( "BusinessName", formData.BusinessName );
            formDataToSend.append( "IdNumber", formData.IdNumber );

            if ( formData.TinNumber ) {
                formDataToSend.append( "TinNumber", formData.TinNumber );
            }

            if ( formData.Location ) {
                if ( formData.Location.District ) {
                    formDataToSend.append( "Location.District", formData.Location.District );
                }
                if ( formData.Location.County ) {
                    formDataToSend.append( "Location.County", formData.Location.County );
                }
                if ( formData.Location.Subcounty ) {
                    formDataToSend.append( "Location.Subcounty", formData.Location.Subcounty );
                }
                if ( formData.Location.Parish ) {
                    formDataToSend.append( "Location.Parish", formData.Location.Parish );
                }
                if ( formData.Location.Village ) {
                    formDataToSend.append( "Location.Village", formData.Location.Village );
                }
            }

            formDataToSend.append( "CertificateOfIncorporation", formData.CertificateOfIncorporation );
            formDataToSend.append( "TradingLicense", formData.TradingLicense );
            formDataToSend.append( "CompanyForm20", formData.CompanyForm20 );
            formDataToSend.append( "BusinessOwnerPhoto", formData.BusinessOwnerPhoto );
            formDataToSend.append( "TaxRegistrationCertificate", formData.TaxRegistrationCertificate );
            formDataToSend.append( "DirectorNationalId", formData.DirectorNationalId );

            const response = await request.post( "/distributors", formDataToSend, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            } );
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries( { queryKey: ["distributors"] } );
            navigate( "/distributors" );
        },
    } );

    const { mutate: toggleDistributorStatus, isPending: isTogglingStatus } = useMutation( {
        mutationFn: async ( { id, action }: { id: number; action: 'activate' | 'deactivate' } ) => {
            const response = await request.post( `/users/activate_deactivate/${id}?action=${action}` );
            return response.data;
        },
        onSuccess: ( _, variables ) => {
            queryClient.invalidateQueries( { queryKey: ["distributors"] } );
            const actionText = variables.action === 'activate' ? 'activated' : 'deactivated';
            toast.success( `Distributor ${actionText} successfully` );
        },
    } );

    return {
        distributors,
        distributorDetails,
        distributorReport,
        agentPerformance,
        isLoadingDistributors,
        isLoadingDistributor: isLoadingDistributors,
        isLoadingDistributorDetails,
        isLoadingReport,
        isLoadingAgentPerformance,
        isCreatingDistributor,
        isTogglingStatus,
        createDistributor,
        refetchDistributors,
        refetchDistributorDetails,
        refetchReport,
        refetchAgentPerformance,
        toggleDistributorStatus,
        activateDistributor: ( id: number ) => toggleDistributorStatus( { id, action: 'activate' } ),
        deactivateDistributor: ( id: number ) => toggleDistributorStatus( { id, action: 'deactivate' } ),
    };
};
