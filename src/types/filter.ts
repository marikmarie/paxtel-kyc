export interface FilterDateRange {
    fromDate: Date | null;
    toDate: Date | null;
}

export type IdType = 'National Id' | 'Refugee Id' | 'Passport' | null;
export type Sex = 'F' | 'M' | null;
export type RegistrationType = 'SimSwap' | 'NewRegistration' | 'Deregistration';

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
    // Search parameters
    searchId?: number;
    searchSurname: string;
    searchGivenName: string;
    searchIdNumber: string;
    searchMsisdn: string;
}

// SIM Search Filter State
export interface SimFilterState {
    // Search parameters
    searchId?: number;
    searchIccid: string;
    searchImsi: string;
    searchMsisdn: string;
}

// MSISDN Search Filter State
export interface MsisdnFilterState {
    // Search parameters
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
