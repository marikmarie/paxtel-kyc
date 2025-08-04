import useRequest from "@/hooks/useRequest";
import { useQuery } from "@tanstack/react-query";
import { useCallback, useState, useEffect } from "react";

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

export interface SimSearchResponse {
	status: number;
	data: {
		sims: Sim[];
		assignedIccids: number;
		totalSimCards: number; // Use this for pagination
	};
}

const SIM_QUERY_KEY = ["sims"] as const;
const INDIVIDUAL_SIM_QUERY_KEY = ["sim"] as const;
const SIM_SEARCH_QUERY_KEY = ["simSearch"] as const;
const MSISDN_SEARCH_QUERY_KEY = ["msisdnSearch"] as const;

// Debounce hook
const useDebounce = <T>( value: T, delay: number ): T => {
	const [debouncedValue, setDebouncedValue] = useState<T>( value );

	useEffect( () => {
		const handler = setTimeout( () => {
			setDebouncedValue( value );
		}, delay );

		return () => {
			clearTimeout( handler );
		};
	}, [value, delay] );

	return debouncedValue;
};

interface UseSimInformationOptions {
	pageNumber?: number;
	pageSize?: number;
	// Search parameters
	searchId?: number;
	searchIccid?: string;
	searchImsi?: string;
	searchMsisdn?: string;
}

export const useSimInformation = (
	id?: string,
	initialPageNumber = 1,
	initialPageSize = 10,
	options: UseSimInformationOptions = {}
) => {
	const request = useRequest();
	const [pageNumber, setPageNumber] = useState( initialPageNumber );
	const [pageSize, setPageSize] = useState( initialPageSize );

	// Debounce search parameters
	const debouncedSearchId = useDebounce( options.searchId, 500 );
	const debouncedSearchIccid = useDebounce( options.searchIccid, 500 );
	const debouncedSearchImsi = useDebounce( options.searchImsi, 500 );
	const debouncedSearchMsisdn = useDebounce( options.searchMsisdn, 500 );

	// Check if any search parameters are provided
	const hasSearchParams = !!(
		debouncedSearchId ||
		debouncedSearchIccid ||
		debouncedSearchImsi ||
		debouncedSearchMsisdn
	);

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
		enabled: !hasSearchParams, // Disable this query when search is active
	} );

	// Search query
	const {
		data: searchResults,
		isLoading: isLoadingSearch,
		refetch: refetchSearch,
	} = useQuery<SimSearchResponse>( {
		queryKey: [
			...SIM_SEARCH_QUERY_KEY,
			debouncedSearchId,
			debouncedSearchIccid,
			debouncedSearchImsi,
			debouncedSearchMsisdn,
		],
		queryFn: async () => {
			const params = new URLSearchParams();
			if ( debouncedSearchId ) params.append( "Id", String( debouncedSearchId ) );
			if ( debouncedSearchIccid ) params.append( "Iccid", debouncedSearchIccid );
			if ( debouncedSearchImsi ) params.append( "Imsi", debouncedSearchImsi );
			if ( debouncedSearchMsisdn ) params.append( "Msisdn", debouncedSearchMsisdn );

			const response = await request.get<SimSearchResponse>(
				`/reports/sims/search?${params.toString()}`
			);
			return response.data;
		},
		enabled: hasSearchParams, // Only enable when search parameters are provided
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

	// Use search results if available, otherwise use regular sims
	const currentData = hasSearchParams ? searchResults : sims;
	const isLoading = hasSearchParams ? isLoadingSearch : isLoadingAllSims;
	const refetch = hasSearchParams ? refetchSearch : refetchSims;

	return {
		sims: currentData,
		sim,
		isLoadingAllSims: isLoading,
		isLoadingSim,
		pageNumber,
		pageSize,
		setPagination,
		goToPage,
		nextPage,
		previousPage,
		refetchSims: refetch,
		totalPages: hasSearchParams ? 1 : Math.ceil( ( sims?.data?.totalSimCards || 0 ) / pageSize ),
		totalCount: hasSearchParams
			? ( searchResults?.data?.sims?.length || 0 )
			: ( sims?.data?.totalSimCards || 0 ),
		// Search functionality
		searchResults,
		isSearching: hasSearchParams,
	};
};

// MSISDN Report Types remain the same
export interface MsisdnReportItem {
	id: number;
	msisdn: string;
	category: string;
	simType?: string;
	status?: string;
	expiryDate?: string | null;
	companyId?: number | null;
	tenantId?: number | null;
	createdAt: string;
	updatedAt: string;
	subscriberNumbers?: number;
	companyNumbers?: number;
	tenantNumbers?: number;
	totalCount?: number;
}

export interface MsisdnReportResponse {
	data: {
		totalNumbers: MsisdnReportItem[];
		subscriberNumbers: number;
		companyNumbers: number;
		tenantNumbers: number;
		totalCount: number;
	};
	status: number;
}

export interface MsisdnSearchResponse {
	status: number;
	data: MsisdnReportItem[];
}

interface UseMsisdnReportOptions {
	pageNumber?: number;
	pageSize?: number;
	// Search parameters
	searchId?: number;
	searchMsisdn?: string;
}

export const useMsisdnReport = (
	initialPageNumber = 1,
	initialPageSize = 10,
	options: UseMsisdnReportOptions = {}
) => {
	const request = useRequest();
	const [pageNumber, setPageNumber] = useState( initialPageNumber );
	const [pageSize, setPageSize] = useState( initialPageSize );

	// Debounce search parameters
	const debouncedSearchId = useDebounce( options.searchId, 500 );
	const debouncedSearchMsisdn = useDebounce( options.searchMsisdn, 500 );

	// Check if any search parameters are provided
	const hasSearchParams = !!(
		debouncedSearchId ||
		debouncedSearchMsisdn
	);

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
		enabled: !hasSearchParams, // Disable this query when search is active
	} );

	// Search query
	const {
		data: searchResults,
		isLoading: isLoadingSearch,
		refetch: refetchSearch,
	} = useQuery<MsisdnSearchResponse>( {
		queryKey: [
			...MSISDN_SEARCH_QUERY_KEY,
			debouncedSearchId,
			debouncedSearchMsisdn,
		],
		queryFn: async () => {
			const params = new URLSearchParams();
			if ( debouncedSearchId ) params.append( "Id", String( debouncedSearchId ) );
			if ( debouncedSearchMsisdn ) params.append( "Msisdn", debouncedSearchMsisdn );

			const response = await request.get<MsisdnSearchResponse>(
				`/reports/msisdns/search?${params.toString()}`
			);
			return response.data;
		},
		enabled: hasSearchParams, // Only enable when search parameters are provided
	} );

	const setPagination = useCallback( ( newPageNumber: number, newPageSize: number ) => {
		setPageNumber( newPageNumber );
		setPageSize( newPageSize );
	}, [] );

	// Use search results if available, otherwise use regular msisdn report
	const currentData = hasSearchParams ? searchResults : msisdnReport;
	const isLoading = hasSearchParams ? isLoadingSearch : isLoadingMsisdnReport;
	const refetch = hasSearchParams ? refetchSearch : refetchMsisdnReport;

	return {
		msisdnReport: currentData,
		isLoadingMsisdnReport: isLoading,
		pageNumber,
		pageSize,
		setPagination,
		refetchMsisdnReport: refetch,
		totalPages: hasSearchParams ? 1 : Math.ceil( ( msisdnReport?.data?.totalCount || 0 ) / pageSize ),
		totalCount: hasSearchParams
			? ( searchResults?.data?.length || 0 )
			: ( msisdnReport?.data?.totalCount || 0 ),
		searchResults,
		isSearching: hasSearchParams,
	};
};
