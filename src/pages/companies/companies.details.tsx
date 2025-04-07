import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useCompanies } from "@/hooks/useCompanies";
import { format } from "date-fns";
import {
	Building2,
	Phone,
	Mail,
	Globe,
	FileText,
	MapPin,
	Calendar,
	User,
	Briefcase,
	BarChart3,
	FileCheck,
	Edit,
	Download,
} from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { DataTable } from "@/components/ui/data-table";
import { companyMsisdnColumns } from "./company-msisdn.columns";

export default function CompanyDetails() {
	const { id } = useParams<{ id: string }>();
	const companyId = id ? parseInt(id) : undefined;

	const { company, companyMsisdns, isLoadingCompany } = useCompanies(companyId);

	const [activeTab, setActiveTab] = useState("overview");

	if (isLoadingCompany) {
		return <CompanyDetailsSkeleton />;
	}

	if (!company) {
		return (
			<div className="flex items-center justify-center h-64">
				<div className="text-center">
					<h2 className="text-2xl font-bold text-gray-700">Company Not Found</h2>
					<p className="text-gray-500 mt-2">
						The company you're looking for doesn't exist or you don't have access.
					</p>
					<Button className="mt-4" asChild>
						<Link to="/companies">Back to Companies</Link>
					</Button>
				</div>
			</div>
		);
	}

	const formattedDate = company.bio.dateOfRegistration
		? format(new Date(company.bio.dateOfRegistration), "MMMM dd, yyyy")
		: "Not available";

	return (
		<div className="h-full flex flex-col space-y-6 mx-auto">
			{/* Header with company name and actions */}
			<div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-4 border-b">
				<div>
					<h1 className="text-2xl font-bold flex items-center">
						<Building2 className="mr-2 h-6 w-6 text-blue-600" />
						{company.bio.companyName}
						{company.bio.isVerified === "VERIFIED" && (
							<Badge className="ml-2 bg-green-100 text-green-800">Verified</Badge>
						)}
					</h1>
					<p className="text-gray-500 text-sm mt-1">
						{company.bio.industrySector} · {company.bio.typeOfBusiness}
					</p>
				</div>
				<div className="flex gap-2">
					<Button variant="outline" asChild>
						<Link to={`/companies/${id}/edit`}>
							<Edit className="mr-2 h-4 w-4" />
							Edit Company
						</Link>
					</Button>
					<Button>
						<FileCheck className="mr-2 h-4 w-4" />
						Verify
					</Button>
				</div>
			</div>

			{/* Stats cards */}
			<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
				<Card>
					<CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
						<CardTitle className="text-sm font-medium">Total Numbers</CardTitle>
						<Phone className="h-4 w-4 text-blue-600" />
					</CardHeader>
					<CardContent>
						<div className="text-2xl font-bold">{company.msisdns.totalNumbers}</div>
					</CardContent>
				</Card>
				<Card>
					<CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
						<CardTitle className="text-sm font-medium">Active Numbers</CardTitle>
						<Badge className="bg-green-100 text-green-800">Active</Badge>
					</CardHeader>
					<CardContent>
						<div className="text-2xl font-bold">{company.msisdns.activeNumbers}</div>
						<p className="text-xs text-gray-500 mt-1">
							{company.msisdns.totalNumbers > 0
								? `${(
										(company.msisdns.activeNumbers /
											company.msisdns.totalNumbers) *
										100
								  ).toFixed(1)}%`
								: "0%"}{" "}
							of total
						</p>
					</CardContent>
				</Card>
				<Card>
					<CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
						<CardTitle className="text-sm font-medium">Inactive Numbers</CardTitle>
						<Badge className="bg-red-100 text-red-800">Inactive</Badge>
					</CardHeader>
					<CardContent>
						<div className="text-2xl font-bold">{company.msisdns.inActiveNumbers}</div>
						<p className="text-xs text-gray-500 mt-1">
							{company.msisdns.totalNumbers > 0
								? `${(
										(company.msisdns.inActiveNumbers /
											company.msisdns.totalNumbers) *
										100
								  ).toFixed(1)}%`
								: "0%"}{" "}
							of total
						</p>
					</CardContent>
				</Card>
			</div>

			{/* Tabs */}
			<Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
				<TabsList className="grid w-full grid-cols-3">
					<TabsTrigger value="overview">Company Overview</TabsTrigger>
					<TabsTrigger value="numbers">Company Numbers</TabsTrigger>
					<TabsTrigger value="documents">Documents</TabsTrigger>
				</TabsList>

				{/* Overview Tab */}
				<TabsContent value="overview" className="space-y-6">
					<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
						{/* Company Information */}
						<Card>
							<CardHeader>
								<CardTitle className="text-lg font-medium flex items-center">
									<Building2 className="h-5 w-5 mr-2 text-blue-600" />
									Company Information
								</CardTitle>
							</CardHeader>
							<CardContent className="space-y-4">
								<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
									<div className="space-y-1">
										<p className="text-sm text-gray-500">Company Name</p>
										<p className="font-medium">{company.bio.companyName}</p>
									</div>
									<div className="space-y-1">
										<p className="text-sm text-gray-500">TIN Number</p>
										<p className="font-medium">{company.bio.tinNumber}</p>
									</div>
									<div className="space-y-1">
										<p className="text-sm text-gray-500">Business Type</p>
										<p className="font-medium">{company.bio.typeOfBusiness}</p>
									</div>
									<div className="space-y-1">
										<p className="text-sm text-gray-500">Industry Sector</p>
										<p className="font-medium">{company.bio.industrySector}</p>
									</div>
									<div className="space-y-1">
										<p className="text-sm text-gray-500">Registration Date</p>
										<p className="font-medium flex items-center">
											<Calendar className="h-4 w-4 mr-1 text-gray-500" />
											{formattedDate}
										</p>
									</div>
									<div className="space-y-1">
										<p className="text-sm text-gray-500">
											Country of Incorporation
										</p>
										<p className="font-medium">
											{company.bio.countryOfIncorporation}
										</p>
									</div>
								</div>
							</CardContent>
						</Card>

						{/* Contact Information */}
						<Card>
							<CardHeader>
								<CardTitle className="text-lg font-medium flex items-center">
									<Mail className="h-5 w-5 mr-2 text-blue-600" />
									Contact Information
								</CardTitle>
							</CardHeader>
							<CardContent className="space-y-4">
								<div className="space-y-1">
									<p className="text-sm text-gray-500">Email Address</p>
									<p className="font-medium flex items-center">
										<Mail className="h-4 w-4 mr-1 text-gray-500" />
										{company.bio.emailAddress}
									</p>
								</div>
								<div className="space-y-1">
									<p className="text-sm text-gray-500">Phone Number</p>
									<p className="font-medium flex items-center">
										<Phone className="h-4 w-4 mr-1 text-gray-500" />
										{company.bio.phoneNumber}
									</p>
								</div>
								<div className="space-y-1">
									<p className="text-sm text-gray-500">Website</p>
									<p className="font-medium flex items-center">
										<Globe className="h-4 w-4 mr-1 text-gray-500" />
										{company.bio.websiteUrl || "Not provided"}
									</p>
								</div>
								<div className="space-y-1">
									<p className="text-sm text-gray-500">Physical Address</p>
									<p className="font-medium flex items-center">
										<MapPin className="h-4 w-4 mr-1 text-gray-500" />
										{company.bio.physicalAddress}
									</p>
								</div>
							</CardContent>
						</Card>

						{/* Representative Information */}
						<Card>
							<CardHeader>
								<CardTitle className="text-lg font-medium flex items-center">
									<User className="h-5 w-5 mr-2 text-blue-600" />
									Company Representative
								</CardTitle>
							</CardHeader>
							<CardContent className="space-y-4">
								<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
									<div className="space-y-1">
										<p className="text-sm text-gray-500">Full Name</p>
										<p className="font-medium">
											{company.representative?.firstName}{" "}
											{company.representative?.lastName}
										</p>
									</div>
									<div className="space-y-1">
										<p className="text-sm text-gray-500">Position</p>
										<p className="font-medium flex items-center">
											<Briefcase className="h-4 w-4 mr-1 text-gray-500" />
											{company.representative?.position}
										</p>
									</div>
									<div className="space-y-1">
										<p className="text-sm text-gray-500">Phone Number</p>
										<p className="font-medium flex items-center">
											<Phone className="h-4 w-4 mr-1 text-gray-500" />
											{company.representative?.msisdn}
										</p>
									</div>
									<div className="space-y-1">
										<p className="text-sm text-gray-500">Email Address</p>
										<p className="font-medium flex items-center">
											<Mail className="h-4 w-4 mr-1 text-gray-500" />
											{company.representative?.emailAddress}
										</p>
									</div>
									<div className="space-y-1">
										<p className="text-sm text-gray-500">NIN</p>
										<p className="font-medium">{company.representative?.nin}</p>
									</div>
								</div>
							</CardContent>
							<CardFooter className="border-t bg-gray-50 px-6 py-3">
								<Button variant="outline" size="sm">
									<Edit className="h-3 w-3 mr-1" />
									Update Representative
								</Button>
							</CardFooter>
						</Card>

						{/* Registration Status */}
						<Card>
							<CardHeader>
								<CardTitle className="text-lg font-medium flex items-center">
									<BarChart3 className="h-5 w-5 mr-2 text-blue-600" />
									Registration Status
								</CardTitle>
							</CardHeader>
							<CardContent className="space-y-4">
								<div className="flex items-center justify-between">
									<span className="text-sm">Verification Status</span>
									<Badge
										className={
											company.bio.isVerified === "VERIFIED"
												? "bg-green-100 text-green-800"
												: "bg-yellow-100 text-yellow-800"
										}
									>
										{company.bio.isVerified || "PENDING"}
									</Badge>
								</div>
								<div className="space-y-1">
									<p className="text-sm text-gray-500">Registration Date</p>
									<p className="font-medium">{formattedDate}</p>
								</div>
								<div className="space-y-1">
									<p className="text-sm text-gray-500">Account Created</p>
									<p className="font-medium">
										{format(new Date(company.bio.createdAt), "MMMM dd, yyyy")}
									</p>
								</div>
								<div className="space-y-1">
									<p className="text-sm text-gray-500">Last Updated</p>
									<p className="font-medium">
										{format(new Date(company.bio.updatedAt), "MMMM dd, yyyy")}
									</p>
								</div>
							</CardContent>
						</Card>
					</div>
				</TabsContent>

				{/* Numbers Tab */}
				<TabsContent value="numbers" className="space-y-4">
					<div className="flex justify-between items-center">
						<h3 className="text-lg font-medium">Company Numbers</h3>
						<div className="flex gap-2">
							<Button variant="outline" size="sm">
								Reserve Numbers
							</Button>
							<Button size="sm">Batch Activation</Button>
						</div>
					</div>

					{companyMsisdns && companyMsisdns.length > 0 ? (
						<Card>
							<CardContent className="p-0">
								<DataTable
									columns={companyMsisdnColumns}
									data={companyMsisdns || []}
								/>
							</CardContent>
						</Card>
					) : (
						<Card className="py-12">
							<div className="text-center">
								<Phone className="w-12 h-12 mx-auto text-gray-300" />
								<h3 className="mt-4 text-lg font-medium">No Numbers Assigned</h3>
								<p className="mt-2 text-sm text-gray-500">
									This company doesn't have any assigned numbers yet.
								</p>
								<Button className="mt-4">Reserve Numbers</Button>
							</div>
						</Card>
					)}
				</TabsContent>

				{/* Documents Tab */}
				<TabsContent value="documents" className="space-y-4">
					<h3 className="text-lg font-medium">Company Documents</h3>

					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
						{company.files &&
							company.files.map((file, index) => (
								<Card key={index} className="overflow-hidden">
									<div className="h-32 bg-gray-100 flex items-center justify-center">
										<FileText className="h-12 w-12 text-gray-400" />
									</div>
									<CardContent className="p-4">
										<h4 className="font-medium mb-1">
											{formatFileType(file.fileType)}
										</h4>
										<p className="text-sm text-gray-500">
											Uploaded with company registration
										</p>
									</CardContent>
									<CardFooter className="bg-gray-50 border-t p-2">
										<Button
											variant="ghost"
											size="sm"
											className="w-full"
											asChild
										>
											<a
												href={file.fileUrl}
												target="_blank"
												rel="noopener noreferrer"
											>
												<Download className="h-4 w-4 mr-2" />
												Download
											</a>
										</Button>
									</CardFooter>
								</Card>
							))}
					</div>

					{(!company.files || company.files.length === 0) && (
						<Card className="py-12">
							<div className="text-center">
								<FileText className="w-12 h-12 mx-auto text-gray-300" />
								<h3 className="mt-4 text-lg font-medium">No Documents Available</h3>
								<p className="mt-2 text-sm text-gray-500">
									No documents have been uploaded for this company.
								</p>
							</div>
						</Card>
					)}
				</TabsContent>
			</Tabs>
		</div>
	);
}

// Helper function to format file type names
function formatFileType(fileType: string): string {
	const typeMap: Record<string, string> = {
		certificateOfIncorporation: "Certificate of Incorporation",
		tradingLicense: "Trading License",
		requestLetter: "Request Letter",
		companyForm7: "Company Form 7",
		companyForm18: "Company Form 18",
	};

	return typeMap[fileType] || fileType;
}

// Skeleton loader for the company details page
const CompanyDetailsSkeleton = () => {
	return (
		<div className="container mx-auto p-6 space-y-6">
			<div className="flex justify-between items-center pb-4 border-b">
				<div>
					<Skeleton className="h-8 w-64" />
					<Skeleton className="h-4 w-48 mt-2" />
				</div>
				<div className="flex gap-2">
					<Skeleton className="h-10 w-32" />
					<Skeleton className="h-10 w-24" />
				</div>
			</div>

			<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
				<Skeleton className="h-28 w-full" />
				<Skeleton className="h-28 w-full" />
				<Skeleton className="h-28 w-full" />
			</div>

			<div className="space-y-2">
				<Skeleton className="h-10 w-full" />
				<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
					<Skeleton className="h-64 w-full" />
					<Skeleton className="h-64 w-full" />
				</div>
			</div>
		</div>
	);
};
