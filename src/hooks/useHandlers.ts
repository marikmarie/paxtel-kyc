import useRequest from "@/hooks/useRequest";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export interface Handler {
	id: number;
	userId: number;
	firstName: string;
	lastName: string;
	msisdn: string;
	emailAddress: string;
	role: string;
	status: string;
	createdAt: string;
	updatedAt: string;
	files: null;
}

export interface HandlerReport {
	total: number;
	today: number;
	thisWeek: number;
	thisMonth: number;
	deregistered: number;
}

export interface Subscriber {
	id: number;
	msisdn: string;
	surname: string;
	givenName: string;
	idNumber: string;
	createdAt: string;
	updatedAt: string;
}

export interface HandlersListResponse {
	status: 200;
	message: "Success";
	data: Handler[];
}

export interface IndividualHandlerResponse {
	status: 200;
	message: "Success";
	data: {
		handler: Handler;
		report: HandlerReport;
		subscribers: Subscriber[];
	};
}

export interface HandlersQueryParams {
	agentId?: number;
	distributorId?: number;
}

const HANDLER_QUERY_KEY = ["handlers"] as const;
const INDIVIDUAL_HANDLER_QUERY_KEY = ["handler"] as const;

export const useHandlerInformation = (id?: string, queryParams?: HandlersQueryParams) => {
	const request = useRequest();
	const queryClient = useQueryClient();

	const buildQueryString = (params?: HandlersQueryParams): string => {
		if (!params) return "";

		const searchParams = new URLSearchParams();

		if (params.agentId) {
			searchParams.append("agentId", params.agentId.toString());
		}

		if (params.distributorId) {
			searchParams.append("distributorId", params.distributorId.toString());
		}

		const queryString = searchParams.toString();
		return queryString ? `?${queryString}` : "";
	};

	const {
		data: handlers,
		isLoading: isLoadingAllHandlers,
		error: handlersError,
		refetch: refetchHandlers,
	} = useQuery({
		queryKey: [...HANDLER_QUERY_KEY, queryParams],
		queryFn: async (): Promise<HandlersListResponse> => {
			const queryString = buildQueryString(queryParams);
			const response = await request.get(`/handlers${queryString}`);
			return response.data;
		},
	});

	const {
		data: handler,
		isLoading: isLoadingHandler,
		error: handlerError,
		refetch: refetchHandler,
	} = useQuery({
		queryKey: [...INDIVIDUAL_HANDLER_QUERY_KEY, id],
		enabled: !!id,
		queryFn: async (): Promise<IndividualHandlerResponse> => {
			const response = await request.get(`/handlers/${id}`);
			return response.data;
		},
	});

	// Handler activation/deactivation mutations
	const { mutate: activateHandler, isPending: isActivatingHandler } = useMutation({
		mutationFn: async (handlerId: number) => {
			const response = await request.patch(`/handlers/status/${handlerId}?action=activate`);
			return response.data;
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: HANDLER_QUERY_KEY });
			queryClient.invalidateQueries({ queryKey: INDIVIDUAL_HANDLER_QUERY_KEY });
			toast.success("Handler activated successfully");
		},
		onError: (error: any) => {
			toast.error(error?.response?.data?.message || "Failed to activate handler");
		},
	});

	const { mutate: deactivateHandler, isPending: isDeactivatingHandler } = useMutation({
		mutationFn: async (handlerId: number) => {
			const response = await request.patch(`/handlers/status/${handlerId}?action=deactivate`);
			return response.data;
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: HANDLER_QUERY_KEY });
			queryClient.invalidateQueries({ queryKey: INDIVIDUAL_HANDLER_QUERY_KEY });
			toast.success("Handler deactivated successfully");
		},
		onError: (error: any) => {
			toast.error(error?.response?.data?.message || "Failed to deactivate handler");
		},
	});

	return {
		handlers,
		handler,

		isLoadingAllHandlers,
		isLoadingHandler,

		handlersError,
		handlerError,

		refetchHandlers,
		refetchHandler,

		activateHandler,
		deactivateHandler,
		isActivatingHandler,
		isDeactivatingHandler,
	};
};
