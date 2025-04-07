export interface AgentHandler {
    firstName: string;
    lastName: string;
    emailAddress: string;
    msisdn: string;
    role: string;
    status: string;
    createdAt: string;
}

export interface BusinessLocation {
    County: string | null;
    Parish: string;
    Village: string;
    District: string;
    Subcounty: string | null;
}

export interface AgentDetails {
    id: number | null;
    firstName: string;
    lastName: string;
    msisdn: string;
    emailAddress: string;
    businessName: string;
    tinNumber: string;
    businessLocation: string;
    distributor: string | null;
    status: string;
    handlers: AgentHandler[];
    totalHandlers: number;
}

export interface AgentDetailsResponse {
    result: AgentDetails[];
    id: number;
    exception: any;
    status: number;
    isCanceled: boolean;
    isCompleted: boolean;
    isCompletedSuccessfully: boolean;
    creationOptions: number;
    asyncState: any;
    isFaulted: boolean;
}
