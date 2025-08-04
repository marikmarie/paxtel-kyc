import { z } from "zod";

export const companyFormSchema = z.object( {
	companyName: z.string().min( 2, "Company name must be at least 2 characters" ),
	emailAddress: z.string().email( "Invalid email address" ),
	phoneNumber: z.string().min( 10, "Phone number must be at least 10 digits" ),
	websiteUrl: z.string().min( 1, "Website URL is required" ).optional(),
	typeOfBusiness: z.string().min( 1, "Business type is required" ),
	industrySector: z.string().min( 1, "Industry sector is required" ),
	tinNumber: z.string().min( 1, "TIN number is required" ),
	dateOfRegistration: z.string().min( 1, "Registration date is required" ),
	countryOfIncorporation: z.string().min( 1, "Country of incorporation is required" ),
	physicalAddress: z.string().min( 1, "Physical address is required" ),
	files: z.object({
		certificateOfIncorporation: z.instanceof(File).optional(),
		tradingLicense: z.instanceof(File).optional(),
		requestLetter: z.instanceof(File).optional(),
		companyForm7: z.instanceof(File).optional(),
		companyForm18: z.instanceof(File).optional(),
	}).optional(),
} );

export const representativeFormSchema = z.object( {
	firstName: z.string().min( 2, "First name must be at least 2 characters" ),
	middleName: z.string().min( 2, "Middle name must be at least 2 characters" ),
	lastName: z.string().min( 2, "Last name must be at least 2 characters" ),
	MSISDN: z.string().min( 10, "Phone number must be at least 10 digits" ),
	EmailAddress: z.string().email( "Invalid email address" ),
	position: z.string().min( 1, "Position is required" ),
	nationality: z.string().min( 1, "Nationality is required" ),
	idType: z.enum( ["National ID", "Passport"] ),
	idNumber: z.string().min( 1, "ID number is required" )
} );

export const reserveNumbersSchema = z.object( {
	rangeStart: z.string().min( 1, "Start range is required" ),
	rangeEnd: z.string().min( 1, "End range is required" ),
	numberOfMsisdns: z.number().min( 1, "Number of MSISDNs must be at least 1" ),
} );

export const batchActivationSchema = z.array(
	z.object( {
		contact: z.string().min( 1, "Contact is required" ),
		iccid: z.string().min( 1, "ICCID is required" ),
		imsi: z.string().min( 1, "IMSI is required" ),
	} )
);

export interface CompanyFormData {
	emailAddress: string;
	companyName: string;
	phoneNumber: string;
	typeOfBusiness: string;
	industrySector: string;
	tinNumber: string;
	dateOfRegistration: string;
	countryOfIncorporation: string;
	physicalAddress: string;
	websiteUrl?: string;
	files?: {
		certificateOfIncorporation?: File | null;
		tradingLicense?: File | null;
		requestLetter?: File | null;
		companyForm7?: File | null;
		companyForm18?: File | null;
	};
}

export interface CompanyApiPayload {
	EmailAddress: string;
	CompanyName: string;
	PhoneNumber: string;
	TypeOfBusiness: string;
	IndustrySector: string;
	TinNumber: string;
	DateOfRegistration: string;
	CountryOfIncorporation: string;
	PhysicalAddress: string;
	WebsiteUrl?: string;
	Files?: {
		CertificateOfIncorporation?: File | null;
		TradingLicense?: File | null;
		RequestLetter?: File | null;
		CompanyForm7?: File | null;
		CompanyForm18?: File | null;
	};
}

export type RepresentativeFormData = z.infer<typeof representativeFormSchema>;
export type ReserveNumbersData = z.infer<typeof reserveNumbersSchema>;
export type BatchActivationData = z.infer<typeof batchActivationSchema>;
