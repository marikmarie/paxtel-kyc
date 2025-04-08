export interface CompanyFormData {
    companyName: string;
    emailAddress: string;
    phoneNumber: string;
    websiteUrl: string;
    typeOfBusiness: string;
    industrySector: string;
    tinNumber: string;
    dateOfRegistration: Date;
    countryOfIncorporation: string;
    physicalAddress: string;
    files: {
        certificateOfIncorporation: File | null;
        tradingLicense: File | null;
        requestLetter: File | null;
        companyForm7: File | null;
        companyForm18: File | null;
    };
}

export interface RepresentativeFormData {
    firstName: string;
    lastName: string;
    msisdn: string;
    emailAddress: string;
    position: string;
    nin: string;
}

export interface ReserveNumbersRequest {
    rangeStart: string;
    rangeEnd: string;
    companyId: number;
    numberOfMsisdns: number;
}

export interface BatchActivationItem {
    contact: string;
    iccid: string;
    imsi: string;
}

export interface CompanyMsisdn {
    id: number;
    iccid: string;
    imsi: string;
    msisdn: string;
    type: string;
    status: string;
    CreatedAt: string;
    UpdatedAt: string;
}


export interface CompanyFiles {
    certificateOfIncorporation: File;
    tradingLicense: File;
    requestLetter: File;
    companyForm7: File;
    companyForm18: File;
}


export interface CompanyDetails {
    bio: {
        id: number;
        companyName: string;
        emailAddress: string;
        phoneNumber: string;
        websiteUrl: string;
        typeOfBusiness: string;
        industrySector: string;
        tinNumber: string;
        dateOfRegistration: string;
        countryOfIncorporation: string;
        physicalAddress: string;
        isVerified: string;
        createdAt: string;
        updatedAt: string;
        files: CompanyFiles[] | null;
    };
    representative: {
        firstName: string;
        lastName: string;
        msisdn: string;
        emailAddress: string;
        position: string;
        nin: string;
    };
    Msisdns: {
        totalNumbers: number;
        activeNumbers: number;
        inActiveNumbers: number;
    };
    files: {
        fileType: string;
        fileUrl: string;
    }[]
}

export interface CompanyRepresentative {
    firstName: string;
    lastName: string;
    msisdn: string;
    emailAddress: string;
    position: string;
    nin: string;
}

export interface ICompanyListResponse {
    data: {
        id: number;
        companyName: string;
        emailAddress: string;
        phoneNumber: string;
        websiteUrl: string;
        typeOfBusiness: string;
        industrySector: string;
        tinNumber: string;
        dateOfRegistration: string;
        countryOfIncorporation: string;
        physicalAddress: string;
        isVerified: string;
        createdAt: string;
        updatedAt: string;
        files: CompanyFiles[] | null;
    }[];
}

