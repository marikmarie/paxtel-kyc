import { SalesAgentsData } from '@/hooks/types';
import useRequest from '@/hooks/useRequest';
import { AgentDetailsResponse } from '@/types/agent.types';
import { useQueryClient, useQuery, useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';

export interface SalesAgent {
    id: number;
    name: string;
    email: string;
    phone: string;
    status: string;
}

export interface AgentFilesResponse {
    status: number;
    message: string;
    data: {
        fileType: string;
        fileUrl: string;
    }[];
}

export interface AgentPerformanceResponse {
    status: number;
    message: string;
    data: {
        subscribers: {
            nationality: string;
            idType: string;
            subscriberMsisdn: string;
            status: string;
            createdAt: string;
            agentFirstName: string;
            agentLastName: string;
            agentNumber: string;
            handlerFirstName: string | null;
            handlerLastName: string | null;
            handlerNumber: string | null;
        }[];
        registeredThisWeek: number;
        registeredThisMonth: number;
        registeredToday: number;
        totalSold: number;
    }
}

const AGENTS_QUERY_KEY = ['allAgents'] as const;
const AGENT_QUERY_KEY = ['agent'] as const;
const AGENT_FILES_QUERY_KEY = ['agentFiles'] as const;

export const useAgents = ( id?: number, phone?: string ) => {
    const queryClient = useQueryClient();
    const request = useRequest();

    const { data: agents, isLoading: isLoadingAllAgents, refetch: refetchAgents } = useQuery<{
        data: {
            salesAgentsData: SalesAgentsData[]
            totalAgentsThisMonth: number
            totalAgentsThisWeek: number
            totalAgentsToday: number
            totalSalesAgents: number
        }
    }>( {
        queryKey: AGENTS_QUERY_KEY,
        queryFn: async () => {
            const response = await request.get( '/reports/GetAllSalesAgents' );
            return response.data;
        },
    } );

    const { data: agent, isLoading: isLoadingAgent } = useQuery<AgentDetailsResponse>( {
        queryKey: [...AGENT_QUERY_KEY, id],
        enabled: !!id,
        queryFn: async () => {
            const response = await request.get( `/reports/getsalesagent?Id=${id}` );
            return response.data.data;
        },
    } );

    const { data: agentFiles, isLoading: isLoadingFiles, refetch: getAgentFiles } = useQuery<AgentFilesResponse>( {
        queryKey: [...AGENT_FILES_QUERY_KEY, phone],
        enabled: !!phone,
        queryFn: async () => {
            const response = await request.get( `/users/getfile?msisdn=${phone}` );
            return response.data;
        },
    } );

    const {
        data: agentPerformance,
        isLoading: isLoadingAgentPerformance,
        refetch: refetchAgentPerformance,
    } = useQuery<AgentPerformanceResponse>( {
        queryKey: ["agent-performance", id],
        queryFn: async () => {
            if ( !id ) {
                throw new Error( "Agent ID is required" );
            }
            const response = await request.get( `/distributors/report/agent-perfomance/${id}` );
            return response.data;
        },
        enabled: !!id,
    } );

    const createAgent = useMutation( {
        mutationFn: async ( formData: FormData ) => {
            return request.post( '/users', formData );
        },
        onSuccess: () => {
            queryClient.invalidateQueries( { queryKey: AGENTS_QUERY_KEY } );
            toast.success( 'Agent created successfully' );
        },
        onError: ( error: any ) => {
            toast.error( error?.response?.data?.message || 'Failed to create agent' );
        },
    } );

    const toggleAgentStatus = useMutation( {
        mutationFn: async ( { id, action }: { id: number; action: 'activate' | 'deactivate' } ) => {
            return request.post( `/users/activate_deactivate/${id}?action=${action}` );
        },
        onSuccess: () => {
            queryClient.invalidateQueries( { queryKey: AGENTS_QUERY_KEY } );
            queryClient.invalidateQueries( { queryKey: [...AGENT_QUERY_KEY, id] } );
        },
    } );

    return {
        agents,
        refetchAgents,
        agent,
        agentPerformance,
        isLoadingAgentPerformance,
        refetchAgentPerformance,
        agentFiles,
        isLoadingAllAgents,
        isLoadingAgent,
        isLoadingFiles,
        getAgentFiles,
        createAgent,
        activateAgent: ( id: number ) => toggleAgentStatus.mutate( { id, action: 'activate' } ),
        deactivateAgent: ( id: number ) => toggleAgentStatus.mutate( { id, action: 'deactivate' } ),
    };
};
