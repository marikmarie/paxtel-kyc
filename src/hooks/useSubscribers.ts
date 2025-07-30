import useRequest from "@/hooks/useRequest";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useCallback, useState } from "react";
import { toast } from "sonner";
import { SubscriberDetails, SubscriberFiles } from "./types";

const SUBSCRIBERS_QUERY_KEY = ["allSubscribers"] as const;
const SUBSCRIBER_QUERY_KEY = ( id?: number ) => ["subscriber", id] as const;
const SUBSCRIBER_FILES_QUERY_KEY = ( phone?: string ) => ["subscriberFiles", phone] as const;

interface SubscribersApiResponse {
	status: number;
	data: {
		subscriberDataDto: any[];
		totalMonthly: number;
		totalWeekly: number;
		totalDaily: number;
		totalSubscribers: number;
	};
}

interface UseSubscribersOptions {
	pageNumber?: number;
	pageSize?: number;
	date?: { fromDate: Date | null; toDate: Date | null };
	userId?: string;
	nationality?: string;
	agentId?: string;
	distributorId?: string;
	sex?: string | null;
	idType?: string | null;
	status?: string[];
}

export const useSubscribers = (
	id?: number,
	phone?: string,
	options: UseSubscribersOptions = {}
) => {
	const queryClient = useQueryClient();
	const request = useRequest();

	const [pageNumber, setPageNumber] = useState( options.pageNumber || 1 );
	const [pageSize, setPageSize] = useState( options.pageSize || 10 );

	const {
		data: allSubscribers,
		isLoading: isLoadingSubscribers,
		refetch: refetchSubscribers,
	} = useQuery<SubscribersApiResponse>( {
		queryKey: [
			...SUBSCRIBERS_QUERY_KEY,
			pageNumber,
			pageSize,
			options,
		],
		queryFn: async () => {
			const params = new URLSearchParams();
			params.append( "pageSize", String( pageSize ) );
			params.append( "pageNumber", String( pageNumber ) );
			if ( options.date?.fromDate )
				params.append( "startDate", options.date.fromDate.toISOString() );
			if ( options.date?.toDate )
				params.append( "endDate", options.date.toDate.toISOString() );
			if ( options.userId ) params.append( "UserId", options.userId );
			if ( options.nationality ) params.append( "Nationality", options.nationality );
			if ( options.sex ) params.append( "sex", options.sex );
			if ( options.idType ) params.append( "idType", options.idType );
			if ( options.status && options.status.length > 0 ) params.append( "RegistrationType", options.status[0] );
			if ( options.distributorId ) params.append( "DistributorId", options.distributorId );

			const response = await request.get<SubscribersApiResponse>(
				`/reports/subscribers?${params.toString()}`
			);
			return response.data;
		},
	} );

	const setPagination = useCallback( ( newPageNumber: number, newPageSize?: number ) => {
		setPageNumber( newPageNumber );
		if ( newPageSize && newPageSize !== pageSize ) {
			setPageSize( newPageSize );
		}
	}, [pageSize] );

	const totalCount = allSubscribers?.data?.totalSubscribers || 0;
	const totalPages = Math.ceil( totalCount / pageSize );

	const { data: subscriber, refetch: refetchSubscriber } = useQuery( {
		queryKey: SUBSCRIBER_QUERY_KEY( id ),
		queryFn: async () =>
			id
				? ( await request.get<{ data: SubscriberDetails }>( `/reports/subscriber/${id}` ) ).data
					.data
				: undefined,
		enabled: !!id,
	} );

	const {
		data: subscriberFiles,
		isFetching: isLoadingSubscriberFiles,
		refetch: refetchSubscriberFiles,
	} = useQuery<{ data: SubscriberFiles } | undefined>( {
		queryKey: SUBSCRIBER_FILES_QUERY_KEY( phone ),
		queryFn: async () =>
			phone
				? {
					data: (
						await request.get<SubscriberFiles>(
							`/subscribers/getfile?msisdn=${phone}`
						)
					).data,
				}
				: undefined,
		enabled: !!phone,
	} );

	const updateSubscriberStatus = useMutation<
		void,
		AxiosError,
		{ action: "activate" | "deactivate" }
	>( {
		mutationFn: async ( { action }: { action: "activate" | "deactivate" } ) => {
			if ( !id ) throw new Error( "Subscriber ID is required" );
			await request.post( `/users/activate_deactivate/${id}?action=${action}` );
		},
		onSuccess: () => {
			queryClient.invalidateQueries( { queryKey: SUBSCRIBERS_QUERY_KEY } );
			queryClient.invalidateQueries( { queryKey: SUBSCRIBER_QUERY_KEY( id ) } );
		},
	} );

	const registerPaxSente = useMutation<void, AxiosError, SubscriberDetails>( {
		mutationFn: async ( subscriber: {
			sex: string;
			dateOfBirth: string;
			surname: any;
			imsi: string;
			givenName: any;
			subscriberMsisdn: any;
			idType: any;
			idNumber: any;
		} ) => {
			if ( subscriber.sex !== "M" && subscriber.sex !== "F" ) {
				throw new Error( "Gender must be 'M' or 'F'" );
			}

			function convertDateFormat( dateStr: string ): string {
				const [day, month, year] = dateStr.split( "/" );
				return `${year}-${month}-${day}`;
			}

			const formattedDob = convertDateFormat( subscriber.dateOfBirth );
			if ( !formattedDob ) {
				throw new Error( "Date of birth is required" );
			}

			const payload = {
				surname: subscriber.surname,
				imsi: parseInt( subscriber.imsi ),
				givenName: subscriber.givenName,
				middleName: "",
				msisdn: subscriber.subscriberMsisdn,
				userName: `${subscriber.givenName} ${subscriber.surname}`,
				dateOfBirth: formattedDob,
				idType: subscriber.idType,
				idNo: subscriber.idNumber,
				gender: subscriber.sex,
			};

			const response = await request.post( "/services/mobile-money", payload );

			const data = response.data;

			// Check and render appropriate toast message
			if ( data.error ) {
				toast.error( data.error );
			} else if ( data.payload?.replyMessage ) {
				toast.success( data.payload.replyMessage );
			} else {
				toast( "Unknown response from server" );
			}
		},
	} );

	// Filtering and resetFilters will be removed in the next step (server-side filtering)
	const filterSubscribers = useCallback( () => { }, [] );
	const resetFilters = useCallback( () => { }, [] );

	return {
		allSubscribers,
		subscriber,
		subscriberFiles,
		isLoadingSubscribers,
		isLoadingSubscriberFiles,
		isRegisteringOnPaxSente: registerPaxSente.isPending,
		refetchSubscriber,
		refetchSubscriberFiles,
		activateSubscriber: () => updateSubscriberStatus.mutate( { action: "activate" } ),
		deactivateSubscriber: () => updateSubscriberStatus.mutate( { action: "deactivate" } ),
		filterSubscribers,
		resetFilters,
		registerPaxSente,
		// Pagination
		pageNumber,
		pageSize,
		setPagination,
		totalPages,
		totalCount,
		refetchSubscribers,
	};
};
