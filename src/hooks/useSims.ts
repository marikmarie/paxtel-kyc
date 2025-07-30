import useRequest from "@/hooks/useRequest";
import { useQuery } from "@tanstack/react-query";
import { useCallback, useState } from "react";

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
		totalSimCards: number; // Use this for pagination
	};
}

const SIM_QUERY_KEY = ["sims"] as const;
const INDIVIDUAL_SIM_QUERY_KEY = ["sim"] as const;

export const useSimInformation = ( id?: string, initialPageNumber = 1, initialPageSize = 10 ) => {
	const request = useRequest();
	const [pageNumber, setPageNumber] = useState( initialPageNumber );
	const [pageSize, setPageSize] = useState( initialPageSize );

	const {
		data: sims,
		isLoading: isLoadingAllSims,
		refetch: refetchSims,
	} = useQuery<ISimsResponse>( {
		queryKey: [...SIM_QUERY_KEY, pageNumber, pageSize],
		queryFn: async () => {
			const response = await request.get(
				`/reports/sims?pageSize=${pageSize}&pageNumber=${pageNumber}`
			);
			return response.data;
		},
	} );

	const { data: sim, isLoading: isLoadingSim } = useQuery<Sim>( {
		queryKey: [...INDIVIDUAL_SIM_QUERY_KEY, id],
		enabled: !!id,
		queryFn: async () => {
			const response = await request.get( `/reports/sims/${id}` );
			return response.data as Sim;
		},
	} );

	const setPagination = useCallback(
		( newPageNumber: number, newPageSize?: number ) => {
			setPageNumber( newPageNumber );
			if ( newPageSize && newPageSize !== pageSize ) {
				setPageSize( newPageSize );
			}
		},
		[pageSize]
	);

	const goToPage = useCallback( ( page: number ) => {
		setPageNumber( page );
	}, [] );

	const nextPage = useCallback( () => {
		const totalPages = Math.ceil( ( sims?.data?.totalSimCards || 0 ) / pageSize );
		if ( pageNumber < totalPages ) {
			setPageNumber( ( prev ) => prev + 1 );
		}
	}, [pageNumber, pageSize, sims?.data?.totalSimCards] );

	const previousPage = useCallback( () => {
		if ( pageNumber > 1 ) {
			setPageNumber( ( prev ) => prev - 1 );
		}
	}, [pageNumber] );

	return {
		sims,
		sim,
		isLoadingAllSims,
		isLoadingSim,
		pageNumber,
		pageSize,
		setPagination,
		goToPage,
		nextPage,
		previousPage,
		refetchSims,
		totalPages: Math.ceil( ( sims?.data?.totalSimCards || 0 ) / pageSize ),
		totalCount: sims?.data?.totalSimCards || 0,
	};
};

// MSISDN Report Types remain the same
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

export const useMsisdnReport = ( initialPageNumber = 1, initialPageSize = 10 ) => {
	const request = useRequest();
	const [pageNumber, setPageNumber] = useState( initialPageNumber );
	const [pageSize, setPageSize] = useState( initialPageSize );

	const {
		data: msisdnReport,
		isLoading: isLoadingMsisdnReport,
		refetch: refetchMsisdnReport,
	} = useQuery<MsisdnReportResponse>( {
		queryKey: ["msisdn-report", pageNumber, pageSize],
		queryFn: async () => {
			const response = await request.get(
				`/reports/msisdns?pageNumber=${pageNumber}&pageSize=${pageSize}`
			);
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
		totalPages: Math.ceil( ( msisdnReport?.data?.totalCount || 0 ) / pageSize ),
		totalCount: msisdnReport?.data?.totalCount || 0,
	};
};
