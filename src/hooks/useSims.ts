import useRequest from '@/hooks/useRequest';
import { useQuery } from '@tanstack/react-query';
import { useCallback, useState } from 'react';

export interface Sim {
    iccid: string;
    id: number;
    imsi: string;
    phoneNumber: string;
    createdAt: string;
    updatedAt: string;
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

// MSISDN Report Types
export interface MsisdnReportItem {
    id: number;
    msisdn: string;
    type: string | null;
    status: string;
    expirydate: string | null;
    companyId: number | null;
    tenantId: number;
    createdAt: string;
    updatedAt: string;
}

export interface MsisdnReportResponse {
    data: {
        totalNumbers: MsisdnReportItem[];
        subscribersNumbers: number;
        companyNumbers: number;
        paxtelNumbers: number;
        totalCount: number;
    };
    status: number;
}

// MSISDN Report Hook
export const useMsisdnReport = ( initialPageNumber = 1, initialPageSize = 10 ) => {
    const request = useRequest();
    const [pageNumber, setPageNumber] = useState( initialPageNumber );
    const [pageSize, setPageSize] = useState( initialPageSize );

    const {
        data: msisdnReport,
        isLoading: isLoadingMsisdnReport,
        refetch: refetchMsisdnReport,
    } = useQuery<MsisdnReportResponse>( {
        queryKey: ['msisdn-report', pageNumber, pageSize],
        queryFn: async () => {
            const response = await request.get( `/reports/msisdns?pageNumber=${pageNumber}&pageSize=${pageSize}` );
            return response.data;
        },
    } );

    const setPagination = useCallback( ( newPageNumber: number, newPageSize: number ) => {
        setPageNumber( newPageNumber );
        setPageSize( newPageSize );
    }, [] );

    return {
        msisdnReport,
        isLoadingMsisdnReport,
        pageNumber,
        pageSize,
        setPagination,
        refetchMsisdnReport,
    };
};
