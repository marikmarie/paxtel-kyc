import useRequest from '@/hooks/useRequest';
import { useQuery } from '@tanstack/react-query';

export interface Sim {
    iccid: string;
    id: number;
    imsi: string;
    phoneNumber: string;
    created_at: string;
    updated_at: string;
}

export interface ISimsResponse {
    status: number;
    data: {
        sims: Sim[];
        assignedIccids: number;
        totalSimCards: number;
    }
}

const SIM_QUERY_KEY = ['sims'] as const;
const INDIVIDUAL_SIM_QUERY_KEY = ['sim'] as const;

export const useSimInformation = ( id?: string ) => {
    const request = useRequest();

    const { data: sims, isLoading: isLoadingAllSims } = useQuery<ISimsResponse>( {
        queryKey: SIM_QUERY_KEY,
        queryFn: async () => {
            const response = await request.get( '/reports/getsiminformation' );
            return response.data;
        },
    } );

    const { data: sim, isLoading: isLoadingSim } = useQuery<Sim>( {
        queryKey: [...INDIVIDUAL_SIM_QUERY_KEY, id],
        enabled: !!id,
        queryFn: async () => {
            const response = await request.get( `/reports/getsiminformation/${id}` );
            return response.data as Sim;
        },
    } );

    return {
        sims,
        sim,
        isLoadingAllSims,
        isLoadingSim,
    };
};
