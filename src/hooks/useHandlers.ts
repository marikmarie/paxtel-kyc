import useRequest from "@/hooks/useRequest";
import { useQuery } from "@tanstack/react-query";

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

	return {
		handlers,
		handler,

		isLoadingAllHandlers,
		isLoadingHandler,

		handlersError,
		handlerError,

		refetchHandlers,
		refetchHandler,
	};
};
