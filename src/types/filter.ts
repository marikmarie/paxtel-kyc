export interface FilterDateRange {
	fromDate: Date | null;
	toDate: Date | null;
}

export type IdType = "National Id" | "Refugee Id" | "Passport" | null;
export type Sex = "F" | "M" | null;
export type RegistrationType = "SimSwap" | "NewRegistration" | "Deregistration";

export interface Agent {
	firstName?: string;
	id?: string;
}

export interface FilterState {
	date: FilterDateRange;
	agentName: string;
	agentId: string;
	userId: string;
	distributorName: string;
	distributorId: string;
	nationality: string;
	sex: Sex;
	idType: IdType;
	status: string[];
	searchId?: number;
	searchSurname: string;
	searchGivenName: string;
	searchIdNumber: string;
	searchMsisdn: string;
}

export interface SimFilterState {
	searchId?: number;
	searchIccid: string;
	searchImsi: string;
	searchMsisdn: string;
}
export interface MsisdnFilterState {
	searchId?: number;
	searchMsisdn: string;
}

export interface FilterProps {
	allAgents: {
		data?: {
			salesAgentsData: Array<{
				firstName?: string;
			}>;
		};
	};
	allSubscribers: {
		data?: {
			subscriberDataDtos: Array<{
				nationality?: string;
			}>;
		};
	};
}
