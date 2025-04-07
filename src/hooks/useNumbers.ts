import useRequest from '@/hooks/useRequest';
import { useQuery } from '@tanstack/react-query';

export interface PhoneNumber {
    id: string;
    msisdn: string;
    type: string;
    status: string;
    expirydate: string;
    created_at: string;
    updated_at: string;
}

const NUMBERS_QUERY_KEY = ['numbers'] as const;

export const useNumbers = ( pageNumber: number, pageSize: number ) => {
    const request = useRequest();

    const { data: numbers, isLoading: isLoadingNumbers } = useQuery( {
        queryKey: [...NUMBERS_QUERY_KEY, pageNumber, pageSize],
        queryFn: async () => {
            const response = await request.get( `/reports/getnumbers?pageNumber=${pageNumber}&pageSize=${pageSize}` );
            return response.data.data.totalNumbers as PhoneNumber[];
        },
    } );

    return {
        numbers,
        isLoadingNumbers,
    };
};

