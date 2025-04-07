import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useCallback, useRef } from "react";
import { IResponse, SubscriberDetails, SubscriberFiles, FilterOptions } from "./types";
import { AxiosError } from "axios";
import useRequest from "@/hooks/useRequest";

const SUBSCRIBERS_QUERY_KEY = ["allSubscribers"] as const;
const SUBSCRIBER_QUERY_KEY = ( id?: number ) => ["subscriber", id] as const;
const SUBSCRIBER_FILES_QUERY_KEY = ( phone?: string ) => ["subscriberFiles", phone] as const;

export const useSubscribers = ( id?: number, phone?: string ) => {
    const queryClient = useQueryClient();
    const request = useRequest();
    const originalDataRef = useRef<IResponse | null>( null );

    const { data: allSubscribers, isLoading: isLoadingSubscribers } = useQuery( {
        queryKey: SUBSCRIBERS_QUERY_KEY,
        queryFn: async () => {
            const response = await request.get<IResponse>( "/reports/GetAllSubscribers" );
            originalDataRef.current = response.data;
            return response.data;
        },
    } );

    const { data: subscriber, refetch: refetchSubscriber } = useQuery( {
        queryKey: SUBSCRIBER_QUERY_KEY( id ),
        queryFn: async () =>
            id
                ? (
                    await request.get<{ data: SubscriberDetails }>(
                        `/reports/getsubscriber?id=${id}`
                    )
                ).data.data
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

    const mutateSubscriberStatus = useMutation<
        void,
        AxiosError,
        { action: "activate" | "deactivate" }
    >( {
        mutationFn: async ( { action } ) => {
            if ( !id ) throw new Error( "Subscriber ID is required" );
            await request.post( `/users/activate_deactivate/${id}?action=${action}` );
        },
        onSuccess: () => {
            queryClient.invalidateQueries( { queryKey: SUBSCRIBERS_QUERY_KEY } );
            queryClient.invalidateQueries( { queryKey: SUBSCRIBER_QUERY_KEY( id ) } );
        },
    } );

    const filterSubscribers = useCallback(
        ( options: Partial<FilterOptions> ) => {
            if ( !allSubscribers?.data?.subscriberDataDto ) return;

            const filtered = allSubscribers.data.subscriberDataDto.filter( ( subscriber ) => {
                const createdDate = new Date( subscriber.created_at );
                const normalizeDate = ( date: Date ) =>
                    new Date( date.getFullYear(), date.getMonth(), date.getDate() );
                const fromDate = options?.date?.fromDate ? new Date( options.date.fromDate ) : null;
                const toDate = options?.date?.toDate ? new Date( options.date.toDate ) : null;
                return (
                    ( !fromDate || normalizeDate( createdDate ) >= normalizeDate( fromDate ) ) &&
                    ( !toDate || normalizeDate( createdDate ) <= normalizeDate( toDate ) ) &&
                    ( !options.agentName ||
                        new RegExp( options.agentName, "i" ).test( subscriber.agentFirstName ) ) &&
                    ( !options.nationality ||
                        new RegExp( options.nationality, "i" ).test( subscriber.nationality ) ) &&
                    ( !options.sex || subscriber.sex === options.sex ) &&
                    ( !options.idType || subscriber.idType === options.idType ) &&
                    ( !options.status ||
                        options.status.some( ( status ) =>
                            new RegExp( `^${status}$`, "i" ).test( subscriber.status )
                        ) )
                );
            } );

            queryClient.setQueryData( SUBSCRIBERS_QUERY_KEY, {
                ...allSubscribers,
                data: { ...allSubscribers.data, subscriberDataDto: filtered },
            } );
        },
        [allSubscribers, queryClient]
    );

    const resetFilters = useCallback( () => {
        if ( originalDataRef.current ) {
            queryClient.setQueryData( SUBSCRIBERS_QUERY_KEY, originalDataRef.current );
        }
    }, [queryClient] );

    return {
        allSubscribers,
        subscriber,
        subscriberFiles,
        isLoadingSubscribers,
        isLoadingSubscriberFiles,
        refetchSubscriber,
        refetchSubscriberFiles,
        activateSubscriber: () => mutateSubscriberStatus.mutate( { action: "activate" } ),
        deactivateSubscriber: () => mutateSubscriberStatus.mutate( { action: "deactivate" } ),
        filterSubscribers,
        resetFilters,
    };
};
