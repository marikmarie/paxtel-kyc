import useRequest from "@/hooks/useRequest";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useCallback, useRef } from "react";
import { toast } from "sonner";
import { FilterOptions, IResponse, SubscriberDetails, SubscriberFiles } from "./types";

const SUBSCRIBERS_QUERY_KEY = ["allSubscribers"] as const;
const SUBSCRIBER_QUERY_KEY = (id?: number) => ["subscriber", id] as const;
const SUBSCRIBER_FILES_QUERY_KEY = (phone?: string) => ["subscriberFiles", phone] as const;

interface PaxSentePayload {
	surname: string;
	imsi: number;
	givenName: string;
	middleName: string;
	msisdn: string;
	userName: string;
	dateOfBirth: string;
	idType: string;
	idNo: string;
	gender: string;
}

export const useSubscribers = (id?: number, phone?: string) => {
	const queryClient = useQueryClient();
	const request = useRequest();
	const originalDataRef = useRef<IResponse | null>(null);

	const { data: allSubscribers, isLoading: isLoadingSubscribers } = useQuery({
		queryKey: SUBSCRIBERS_QUERY_KEY,
		queryFn: async () => {
			const response = await request.get<IResponse>(
				"/reports/subscribers?pageSize=10&pageNumber=1"
			);
			originalDataRef.current = response.data;
			return response.data;
		},
	});

	const { data: subscriber, refetch: refetchSubscriber } = useQuery({
		queryKey: SUBSCRIBER_QUERY_KEY(id),
		queryFn: async () =>
			id
				? (await request.get<{ data: SubscriberDetails }>(`/reports/subscriber${id}`)).data
						.data
				: undefined,
		enabled: !!id,
	});

	const {
		data: subscriberFiles,
		isFetching: isLoadingSubscriberFiles,
		refetch: refetchSubscriberFiles,
	} = useQuery<{ data: SubscriberFiles } | undefined>({
		queryKey: SUBSCRIBER_FILES_QUERY_KEY(phone),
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
	});

	const updateSubscriberStatus = useMutation<
		void,
		AxiosError,
		{ action: "activate" | "deactivate" }
	>({
		mutationFn: async ({ action }: { action: "activate" | "deactivate" }) => {
			if (!id) throw new Error("Subscriber ID is required");
			await request.post(`/users/activate_deactivate/${id}?action=${action}`);
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: SUBSCRIBERS_QUERY_KEY });
			queryClient.invalidateQueries({ queryKey: SUBSCRIBER_QUERY_KEY(id) });
		},
	});

	const registerPaxSente = useMutation<void, AxiosError, SubscriberDetails>({
		mutationFn: async (subscriber: {
			sex: string;
			dateOfBirth: string;
			surname: any;
			imsi: string;
			givenName: any;
			subscriberMsisdn: any;
			idType: any;
			idNumber: any;
		}) => {
			if (subscriber.sex !== "M" && subscriber.sex !== "F") {
				throw new Error("Gender must be 'M' or 'F'");
			}

			function convertDateFormat(dateStr: string): string {
				const [day, month, year] = dateStr.split("/");
				return `${year}-${month}-${day}`;
			}

			const formattedDob = convertDateFormat(subscriber.dateOfBirth);
			if (!formattedDob) {
				throw new Error("Date of birth is required");
			}

			const payload: PaxSentePayload = {
				surname: subscriber.surname,
				imsi: parseInt(subscriber.imsi),
				givenName: subscriber.givenName,
				middleName: "",
				msisdn: subscriber.subscriberMsisdn,
				userName: `${subscriber.givenName} ${subscriber.surname}`,
				dateOfBirth: formattedDob,
				idType: subscriber.idType,
				idNo: subscriber.idNumber,
				gender: subscriber.sex,
			};

			const response = await request.post("/services/mobile-money", payload);

			const data = response.data;

			// Check and render appropriate toast message
			if (data.error) {
				toast.error(data.error);
			} else if (data.payload?.replyMessage) {
				toast.success(data.payload.replyMessage);
			} else {
				toast("Unknown response from server");
			}
		},
	});

	const filterSubscribers = useCallback(
		// fromDate should be set to start of day and toDate to end of day before calling this function.
		// This logic is inclusive of both endpoints.
		(options: Partial<FilterOptions>) => {
			if (!allSubscribers?.data?.subscriberDataDto) return;

			const filtered = allSubscribers.data.subscriberDataDto.filter(
				(subscriber: {
					createdAt: string | number | Date;
					agentFirstName: string;
					nationality: string;
					sex: string;
					idType: string;
					status: string;
				}) => {
					const createdDate = new Date(subscriber.createdAt);

					// Set fromDate to start of day, toDate to end of day
					const fromDate = options?.date?.fromDate
						? new Date(options.date.fromDate.setHours(0, 0, 0, 0))
						: null;
					const toDate = options?.date?.toDate
						? new Date(options.date.toDate.setHours(23, 59, 59, 999))
						: null;

					return (
						(!fromDate || createdDate >= fromDate) &&
						(!toDate || createdDate <= toDate) &&
						(!options.agentName ||
							new RegExp(options.agentName, "i").test(subscriber.agentFirstName)) &&
						(!options.nationality ||
							new RegExp(options.nationality, "i").test(subscriber.nationality)) &&
						(!options.sex || subscriber.sex === options.sex) &&
						(!options.idType || subscriber.idType === options.idType) &&
						(!options.status ||
							options.status.some((status) =>
								new RegExp(`^${status}$`, "i").test(subscriber.status)
							))
					);
				}
			);

			queryClient.setQueryData(SUBSCRIBERS_QUERY_KEY, {
				...allSubscribers,
				data: { ...allSubscribers.data, subscriberDataDto: filtered },
			});
		},
		[allSubscribers, queryClient]
	);

	const resetFilters = useCallback(() => {
		if (originalDataRef.current) {
			queryClient.setQueryData(SUBSCRIBERS_QUERY_KEY, originalDataRef.current);
		}
	}, [queryClient]);

	return {
		allSubscribers,
		subscriber,
		subscriberFiles,
		isLoadingSubscribers,
		isLoadingSubscriberFiles,
		isRegisteringOnPaxSente: registerPaxSente.isPending,
		refetchSubscriber,
		refetchSubscriberFiles,
		activateSubscriber: () => updateSubscriberStatus.mutate({ action: "activate" }),
		deactivateSubscriber: () => updateSubscriberStatus.mutate({ action: "deactivate" }),
		filterSubscribers,
		resetFilters,
		registerPaxSente,
	};
};
