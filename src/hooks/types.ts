export interface SubscriberFiles {
    status: number;
    message: string;
    data: {
        fileType: string;
        fileUrl: string;
    }[];
}

export interface SubscriberDetails {
    id: number;
    surname: string;
    givenName: string;
    dateOfBirth: string;
    nationality: string;
    sex: string;
    idType: string;
    idNumber: string;
    verificationStatus: string;
    district: string;
    county: string;
    subcounty: string;
    parish: string;
    village: string;
    subscriberMsisdn: string;
    imsi: string;
    iccid: string;
    registrationType: string;
    categoryType: string;
    simType: string;
    status: string;
    expirydate: string | null;
    createdAt: string;
    agentFirstName: string;
    agentLastName: string;
    agentNumber: string;
    handlerFirstName: string;
    handlerLastName: string;
    handlerNumber: string;
    oldImsi: string | null;
    oldIccid: string | null;
    oldMsisdn: string | null;
}

export interface SubscriberDataDto {
    id: number;
    surname: string;
    givenName: string;
    dateOfBirth: string;
    nationality: string;
    sex: string;
    idType: string;
    idNumber: string;
    idIssuingDate: string;
    idExpiryDate: string;
    district: string;
    county: string;
    subcounty: string;
    parish: string;
    village: string;
    subscriberMsisdn: string;
    imsi: string;
    iccid: string;
    registrationType: string;
    categoryType: string;
    simType: string;
    status: string;
    expirydate: string | null;
    createdAt: string;
    agentFirstName: string;
    agentLastName: string;
    agentNumber: string;
    handlerFirstName: string | null;
    handlerLastName: string | null;
    handlerNumber: string | null;
    oldImsi: string | null;
    oldIccid: string | null;
    oldMsisdn: string | null;
}

export interface Data {
    subscriberDataDto: SubscriberDataDto[];
    totalSubscribers: number;
    percentageChange: number;
    totalMonthly: number;
    totalWeekly: number;
    totalDaily: number;
}

export interface IResponse {
    status: number;
    data: Data;
}

export type RegistrationType = 'SimSwap' | 'NewRegistration' | 'Deregistration';

export type FilterOptions = {
    date: {
        fromDate: Date | null;
        toDate: Date | null;
    };
    userId: string | null;
    nationality: string;
    agentName: string;
    sex: 'F' | 'M' | null;
    idType: 'National Id' | 'Refugee Id' | 'Passport' | null;
    status: string[];
};

export interface AgentFiles {
    status: number;
    message: string;
    data: {
        fileType: string;
        fileUrl: string;
    }[];
}

export interface Result {
    firstName: string;
    lastName: string;
    msisdn: string;
    status: string;
    businessName: string;
    distributor: string;
    tinNumber: string;
    totalHandlers: number;
    businessLocation: string;
}

export interface Data {
    result: Result[];
    id: number;
    exception?: any;
    status: number;
    isCanceled: boolean;
    isCompleted: boolean;
    isCompletedSuccessfully: boolean;
    creationOptions: number;
    asyncState?: any;
    isFaulted: boolean;
}

export interface SalesAgent {
    result: SalesAgentsData[];
    status: number;
    data: Data;
}

export interface SalesAgentsData {
    createdAt: string | number | Date;
    avatarUrl: string;
    id: number;
    firstName: string;
    lastName: string;
    msisdn: string;
    emailAddress: string;
    businessName: string;
    tinNumber: string;
    businessLocation: string;
    handlers: {
        firstName: string;
        lastName: string;
        emailAddress: string;
        msisdn: string;
        role: string;
        status: string;
        createdAt: string;
    }[];
    distributor: string;
    status: string;
    totalHandlers: number;
}

export interface Data {
    salesAgentsData: SalesAgentsData[];
    currentMonthSalesAgents: number;
    previousMonthSalesAgents: number;
    percentageChange: number;
    totalAgentsThisMonth: number;
    totalAgentsThisWeek: number;
    totalAgentsToday: number;
    totalSalesAgents: number;
}

export interface Distributor {
    id: number;
    businessName: string;
    email: string;
    masterNumber: string;
    status: "ACTIVE" | "INACTIVE" | "DISABLED";
    createdAt: string;
    updatedAt: string;
    totalAgents: number;
    totalRegistrations: number;
    files: {
        certificateOfIncorporation?: string;
        tradingLicense?: string;
        companyForm20?: string;
        taxRegistrationCertificate?: string;
        directorPhoto?: string;
        directorNationalId?: string;
    };
}

export interface DistributorFormData {
    businessName: string;
    email: string;
    masterNumber: string;
    files: {
        certificateOfIncorporation: File;
        tradingLicense: File;
        companyForm20: File;
        taxRegistrationCertificate: File;
        directorPhoto: File;
        directorNationalId: File;
    };
}

export interface DistributorActivity {
    id: number;
    distributorId: number;
    agentId: number;
    agentName: string;
    registrationType: "NEW" | "SWAP" | "DEREGISTRATION";
    msisdn: string;
    subscriberId: number;
    createdAt: string;
}

export interface TransferAgentData {
    agentId: number;
    fromDistributorId: number;
    toDistributorId: number;
    reason: string;
}
