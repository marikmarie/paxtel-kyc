import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable } from "@/components/ui/data-table";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useCompanies } from "@/hooks/useCompanies";
import { Viewer } from "@react-pdf-viewer/core";
import { format } from "date-fns";
import {
	Activity,
	AlertCircle,
	Briefcase,
	Building2,
	Calendar,
	CheckCircle,
	ChevronRight,
	Clock,
	Download,
	Edit,
	FileText,
	Globe,
	Mail,
	MapPin,
	Phone,
	Plus,
	Shield,
	TrendingUp,
	User,
	Users,
	X,
} from "lucide-react";
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { companyMsisdnColumns } from "./company-msisdn.columns";
import ExportNumbers from "./export-numbers";
import RepresentativeForm from "./representative.form";

const CompanyDetailsSkeleton = () => {
	return (
		<div className="min-h-screen bg-gray-50/50">
			<div className="space-y-8">
				{/* Header Skeleton */}
				<div className="bg-white rounded-lg border shadow-sm p-6">
					<div className="flex justify-between items-start">
						<div className="flex-1">
							<div className="flex items-center gap-3 mb-2">
								<div className="h-10 w-10 rounded-lg bg-gray-200 animate-pulse" />
								<div className="h-8 w-64 bg-gray-200 animate-pulse rounded" />
								<div className="h-6 w-20 rounded-full bg-gray-200 animate-pulse" />
							</div>
							<div className="h-4 w-48 mt-2 bg-gray-200 animate-pulse rounded" />
							<div className="h-3 w-32 mt-1 bg-gray-200 animate-pulse rounded" />
						</div>
						<div className="h-10 w-32 bg-gray-200 animate-pulse rounded" />
					</div>
				</div>

				{/* Stats Cards Skeleton */}
				<div className="grid grid-cols-1 md:grid-cols-4 gap-6">
					{[...Array(4)].map((_, i) => (
						<div key={i} className="bg-white rounded-lg border shadow-sm p-6">
							<div className="flex items-center justify-between mb-4">
								<div className="h-4 w-24 bg-gray-200 animate-pulse rounded" />
								<div className="h-5 w-5 rounded bg-gray-200 animate-pulse" />
							</div>
							<div className="h-8 w-16 mb-2 bg-gray-200 animate-pulse rounded" />
							<div className="h-3 w-20 bg-gray-200 animate-pulse rounded" />
						</div>
					))}
				</div>

				{/* Content Skeleton */}
				<div className="bg-white rounded-lg border shadow-sm">
					<div className="border-b px-6 py-4">
						<div className="h-10 w-96 bg-gray-200 animate-pulse rounded" />
					</div>
					<div className="p-6">
						<div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
							{[...Array(3)].map((_, i) => (
								<div key={i} className="space-y-4">
									<div className="h-6 w-48 bg-gray-200 animate-pulse rounded" />
									<div className="space-y-3">
										{[...Array(4)].map((_, j) => (
											<div key={j} className="space-y-1">
												<div className="h-3 w-24 bg-gray-200 animate-pulse rounded" />
												<div className="h-4 w-full bg-gray-200 animate-pulse rounded" />
											</div>
										))}
									</div>
								</div>
							))}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default function CompanyDetails() {
	const { id } = useParams<{ id: string }>();
	const companyId = id ? parseInt(id) : undefined;
	const [showRepresentativeForm, setShowRepresentativeForm] = useState(false);
	const { company, companyMsisdns, isLoadingCompany } = useCompanies(companyId);
	const [activeTab, setActiveTab] = useState("overview");

	if (isLoadingCompany) {
		return <CompanyDetailsSkeleton />;
	}

	if (!company) {
		return (
			<div className="flex items-center justify-center h-64">
				<div className="text-center">
					<Building2 className="w-16 h-16 mx-auto text-gray-300 mb-4" />
					<h2 className="text-2xl font-bold text-gray-700">Company Not Found</h2>
					<p className="text-gray-500 mt-2">
						The company you're looking for doesn't exist or you don't have access.
					</p>
					<Button className="mt-4" asChild>
						<Link to="/companies">
							<ChevronRight className="w-4 h-4 mr-2 rotate-180" />
							Back to Companies
						</Link>
					</Button>
				</div>
			</div>
		);
	}

	const formattedDate = company.bio.dateOfRegistration
		? format(new Date(company.bio.dateOfRegistration), "MMMM dd, yyyy")
		: "Not available";

	const getVerificationIcon = (status: string) => {
		switch (status?.toUpperCase()) {
			case "VERIFIED":
				return <CheckCircle className="h-4 w-4 text-green-600" />;
			case "PENDING":
				return <Clock className="h-4 w-4 text-yellow-600" />;
			default:
				return <AlertCircle className="h-4 w-4 text-red-600" />;
		}
	};

	const getVerificationBadge = (status: string) => {
		switch (status?.toUpperCase()) {
			case "VERIFIED":
				return (
					<Badge className="bg-green-100 text-green-800 border-green-200">Verified</Badge>
				);
			case "PENDING":
				return (
					<Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">
						Pending
					</Badge>
				);
			default:
				return <Badge className="bg-red-100 text-red-800 border-red-200">Unverified</Badge>;
		}
	};

	return (
		<div className="space-y-8 animate-fade-in">
			{/* Header Section */}
			<header className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-6 p-6 bg-gradient-to-r from-primary/5 via-white to-secondary/5 rounded-2xl border border-primary/10 shadow-sm">
				<div className="flex items-center gap-4">
					<Button variant="ghost" size="icon" asChild className="rounded-xl">
						<Link to="/companies">
							<ChevronRight className="h-4 w-4 rotate-180" />
						</Link>
					</Button>
					<div className="space-y-2">
						<div className="flex items-center gap-3">
							<div className="p-2 rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10">
								<Building2 className="h-6 w-6 text-primary" />
							</div>
							<h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
								{company.bio.companyName}
							</h1>
							{getVerificationBadge(company.bio.isVerified)}
						</div>
						<div className="flex items-center gap-4 flex-wrap">
							<span className="text-sm font-medium text-gray-600 flex items-center gap-2 px-3 py-1.5 bg-white rounded-full border border-gray-200/60 shadow-sm">
								<Briefcase className="w-4 h-4 text-primary" />
								{company.bio.industrySector} • {company.bio.typeOfBusiness}
							</span>
							<span className="text-sm font-medium text-gray-600 flex items-center gap-2 px-3 py-1.5 bg-white rounded-full border border-gray-200/60 shadow-sm">
								<Calendar className="w-4 h-4 text-primary" />
								Registered on {formattedDate}
							</span>
						</div>
					</div>
				</div>

				<div className="flex flex-wrap gap-3">
					<Button
						variant="outline"
						asChild
						className="rounded-xl border-gray-200/60 hover:border-primary/30 hover:bg-primary/5 transition-all duration-300"
					>
						<Link to={`/companies/${id}/edit`}>
							<Edit className="mr-2 h-4 w-4" />
							Edit Company
						</Link>
					</Button>
				</div>
			</header>

			{/* Stats Cards */}
			<div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
				<Card className="overflow-hidden border-gray-200/60 hover:border-gray-300/60 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-500 hover:scale-105 group">
					<CardHeader className="pb-3 flex flex-row items-center justify-between space-y-0 bg-gradient-to-r from-primary/10 to-secondary/10 border-b border-gray-100/50">
						<CardTitle className="text-sm font-semibold text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
							Total Numbers
						</CardTitle>
						<div className="p-2 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 group-hover:scale-110 transition-transform duration-300">
							<Phone className="h-5 w-5 text-primary" />
						</div>
					</CardHeader>
					<CardContent className="pt-4 pb-4">
						<div className="text-3xl font-bold text-primary group-hover:scale-105 transition-transform duration-300">
							{company.Msisdns.totalNumbers.toLocaleString()}
						</div>
						<p className="text-xs mt-1 text-gray-500">All assigned numbers</p>
					</CardContent>
				</Card>

				<Card className="overflow-hidden border-gray-200/60 hover:border-gray-300/60 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-500 hover:scale-105 group">
					<CardHeader className="pb-3 flex flex-row items-center justify-between space-y-0 bg-gradient-to-r from-secondary/10 to-secondary/5 border-b border-gray-100/50">
						<CardTitle className="text-sm font-semibold text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
							Active Numbers
						</CardTitle>
						<div className="p-2 rounded-lg bg-gradient-to-br from-secondary/20 to-secondary/10 group-hover:scale-110 transition-transform duration-300">
							<Activity className="h-5 w-5 text-secondary" />
						</div>
					</CardHeader>
					<CardContent className="pt-4 pb-4">
						<div className="text-3xl font-bold text-secondary group-hover:scale-105 transition-transform duration-300">
							{company.Msisdns.activeNumbers.toLocaleString()}
						</div>
						<div className="flex items-center gap-2 mt-1">
							<TrendingUp className="h-3 w-3 text-secondary" />
							<p className="text-xs text-secondary">
								{company.Msisdns.totalNumbers > 0
									? `${(
											(company.Msisdns.activeNumbers /
												company.Msisdns.totalNumbers) *
											100
									  ).toFixed(1)}%`
									: "0%"}{" "}
								of total
							</p>
						</div>
					</CardContent>
				</Card>

				<Card className="overflow-hidden border-gray-200/60 hover:border-gray-300/60 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-500 hover:scale-105 group">
					<CardHeader className="pb-3 flex flex-row items-center justify-between space-y-0 bg-gradient-to-r from-primary/5 to-primary/10 border-b border-gray-100/50">
						<CardTitle className="text-sm font-semibold text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
							Inactive Numbers
						</CardTitle>
						<div className="p-2 rounded-lg bg-gradient-to-br from-primary/15 to-primary/25 group-hover:scale-110 transition-transform duration-300">
							<AlertCircle className="h-5 w-5 text-primary/80" />
						</div>
					</CardHeader>
					<CardContent className="pt-4 pb-4">
						<div className="text-3xl font-bold text-primary/80 group-hover:scale-105 transition-transform duration-300">
							{company.Msisdns.inActiveNumbers.toLocaleString()}
						</div>
						<p className="text-sm text-red-600 mt-1">
							{company.Msisdns.totalNumbers > 0
								? `${(
										(company.Msisdns.inActiveNumbers /
											company.Msisdns.totalNumbers) *
										100
								  ).toFixed(1)}%`
								: "0%"}{" "}
							of total
						</p>
					</CardContent>
				</Card>

				<Card className="border-l-4 border-l-purple-500">
					<CardHeader className="pb-2">
						<div className="flex items-center justify-between">
							<CardTitle className="text-sm font-medium text-gray-600">
								Representatives
							</CardTitle>
							<Users className="h-5 w-5 text-purple-600" />
						</div>
					</CardHeader>
					<CardContent>
						<div className="text-3xl font-bold text-gray-900">
							{company.representative ? "1" : "0"}
						</div>
						<p className="text-sm text-gray-500 mt-1">
							{company.representative ? "Representative added" : "No representative"}
						</p>
					</CardContent>
				</Card>
			</div>

			{/* Main Content Tabs */}
			<div className="bg-white rounded-lg border shadow-sm">
				<Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
					<div className="border-b px-6">
						<TabsList className="grid w-full grid-cols-3 bg-transparent h-12">
							<TabsTrigger
								value="overview"
								className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700 data-[state=active]:border-b-2 data-[state=active]:border-blue-700"
							>
								Company Overview
							</TabsTrigger>
							<TabsTrigger
								value="numbers"
								className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700 data-[state=active]:border-b-2 data-[state=active]:border-blue-700"
							>
								Company Numbers ({company.Msisdns.totalNumbers})
							</TabsTrigger>
							<TabsTrigger
								value="documents"
								className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700 data-[state=active]:border-b-2 data-[state=active]:border-blue-700"
							>
								Documents ({company.files?.length || 0})
							</TabsTrigger>
						</TabsList>
					</div>

					<TabsContent value="overview" className="p-6 space-y-6">
						<div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
							{/* Company Information */}
							<Card className="lg:col-span-1">
								<CardHeader>
									<CardTitle className="text-lg font-semibold flex items-center">
										<Building2 className="h-5 w-5 mr-2 text-blue-600" />
										Company Information
									</CardTitle>
								</CardHeader>
								<CardContent className="space-y-4">
									<div className="space-y-3">
										<InfoItem
											label="Company Name"
											value={company.bio.companyName}
										/>
										<InfoItem
											label="TIN Number"
											value={company.bio.tinNumber}
										/>
										<InfoItem
											label="Business Type"
											value={company.bio.typeOfBusiness}
										/>
										<InfoItem
											label="Industry Sector"
											value={company.bio.industrySector}
										/>
										<InfoItem
											label="Registration Date"
											value={formattedDate}
											icon={<Calendar className="h-4 w-4 text-gray-500" />}
										/>
										<InfoItem
											label="Country of Incorporation"
											value={company.bio.countryOfIncorporation}
										/>
									</div>
								</CardContent>
							</Card>

							{/* Contact Information */}
							<Card className="lg:col-span-1">
								<CardHeader>
									<CardTitle className="text-lg font-semibold flex items-center">
										<Mail className="h-5 w-5 mr-2 text-blue-600" />
										Contact Information
									</CardTitle>
								</CardHeader>
								<CardContent className="space-y-4">
									<div className="space-y-3">
										<InfoItem
											label="Email Address"
											value={company.bio.emailAddress}
											icon={<Mail className="h-4 w-4 text-gray-500" />}
										/>
										<InfoItem
											label="Phone Number"
											value={company.bio.phoneNumber}
											icon={<Phone className="h-4 w-4 text-gray-500" />}
										/>
										<InfoItem
											label="Website"
											value={company.bio.websiteUrl || "Not provided"}
											icon={<Globe className="h-4 w-4 text-gray-500" />}
										/>
										<InfoItem
											label="Physical Address"
											value={company.bio.physicalAddress}
											icon={<MapPin className="h-4 w-4 text-gray-500" />}
										/>
									</div>
								</CardContent>
							</Card>

							{/* Representative Information */}
							<Card className="lg:col-span-1">
								<CardHeader>
									<div className="flex items-center justify-between">
										<CardTitle className="text-lg font-semibold flex items-center">
											<User className="h-5 w-5 mr-2 text-blue-600" />
											Company Representative
										</CardTitle>
										{!company.representative && (
											<Button
												variant="outline"
												size="sm"
												onClick={() =>
													setShowRepresentativeForm(
														!showRepresentativeForm
													)
												}
											>
												{showRepresentativeForm ? (
													<X className="h-4 w-4 mr-2" />
												) : (
													<Plus className="h-4 w-4 mr-2" />
												)}
												{showRepresentativeForm
													? "Cancel"
													: "Add Representative"}
											</Button>
										)}
									</div>
								</CardHeader>
								<CardContent>
									{showRepresentativeForm ? (
										<RepresentativeForm
											onSuccess={() => setShowRepresentativeForm(false)}
										/>
									) : company.representative ? (
										<div className="space-y-3">
											<InfoItem
												label="Full Name"
												value={`${company.representative.firstName} ${company.representative.lastName}`}
											/>
											<InfoItem
												label="Position"
												value={company.representative.position}
												icon={
													<Briefcase className="h-4 w-4 text-gray-500" />
												}
											/>
											<InfoItem
												label="Phone Number"
												value={company.representative.msisdn}
												icon={<Phone className="h-4 w-4 text-gray-500" />}
											/>
											<InfoItem
												label="Email Address"
												value={company.representative.emailAddress}
												icon={<Mail className="h-4 w-4 text-gray-500" />}
											/>
											<InfoItem
												label="NIN"
												value={company.representative.idNumber}
											/>
										</div>
									) : (
										<div className="text-center py-8">
											<User className="w-12 h-12 mx-auto text-gray-300 mb-3" />
											<p className="text-gray-500 text-sm">
												No representative added yet
											</p>
										</div>
									)}
								</CardContent>
							</Card>

							{/* Registration Status */}
							<Card>
								<CardHeader>
									<CardTitle className="text-lg font-semibold flex items-center">
										<Shield className="h-5 w-5 mr-2 text-blue-600" />
										Registration Status
									</CardTitle>
								</CardHeader>
								<CardContent className="space-y-4">
									<div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
										<div className="flex items-center gap-2">
											{getVerificationIcon(company.bio.isVerified)}
											<span className="font-medium">Verification Status</span>
										</div>
										{getVerificationBadge(company.bio.isVerified)}
									</div>
									<Separator />
									<div className="space-y-3">
										<InfoItem label="Registration Date" value={formattedDate} />
										<InfoItem
											label="Account Created"
											value={format(
												new Date(company.bio.createdAt),
												"MMMM dd, yyyy"
											)}
										/>
										<InfoItem
											label="Last Updated"
											value={format(
												new Date(company.bio.updatedAt),
												"MMMM dd, yyyy"
											)}
										/>
									</div>
								</CardContent>
							</Card>
						</div>
					</TabsContent>

					<TabsContent value="numbers" className="p-0">
						<div className="p-6 border-b bg-gray-50/50">
							<div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
								<div>
									<h3 className="text-lg font-semibold text-gray-900">
										Company Numbers
									</h3>
									<p className="text-sm text-gray-600">
										Manage and export all numbers assigned to this company
									</p>
								</div>
								<ExportNumbers
									companyId={companyId!}
									totalNumbers={company.Msisdns.totalNumbers}
								/>
							</div>
						</div>

						<div className="p-6">
							{companyMsisdns && companyMsisdns.length > 0 ? (
								<div className="border rounded-lg overflow-hidden">
									<DataTable
										columns={companyMsisdnColumns}
										data={companyMsisdns || []}
									/>
								</div>
							) : (
								<Card className="py-16">
									<div className="text-center">
										<Phone className="w-16 h-16 mx-auto text-gray-300 mb-4" />
										<h3 className="text-xl font-semibold text-gray-900 mb-2">
											No Numbers Assigned
										</h3>
										<p className="text-gray-600 mb-6 max-w-md mx-auto">
											This company doesn't have any assigned numbers yet.
											Numbers will appear here once they are allocated.
										</p>
									</div>
								</Card>
							)}
						</div>
					</TabsContent>

					<TabsContent value="documents" className="p-6">
						{company.files && company.files.length > 0 ? (
							<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
								{company.files.map((file, index) => {
									const isPdf = file.fileUrl.endsWith(".pdf");
									const isImage =
										file.fileUrl.endsWith(".jpg") ||
										file.fileUrl.endsWith(".jpeg") ||
										file.fileUrl.endsWith(".png");

									return (
										<Card
											key={index}
											className="overflow-hidden hover:shadow-md transition-shadow"
										>
											<div className="aspect-video bg-gray-50 flex items-center justify-center border-b">
												{isPdf ? (
													<div className="w-full h-full">
														<Viewer
															fileUrl={file.fileUrl}
															plugins={[]}
														/>
													</div>
												) : isImage ? (
													<img
														src={file.fileUrl}
														alt={file.fileType}
														className="w-full h-full object-cover"
													/>
												) : (
													<FileText className="w-12 h-12 text-gray-400" />
												)}
											</div>
											<CardContent className="p-4">
												<h4 className="font-semibold mb-1 truncate">
													{formatFileType(file.fileType)}
												</h4>
												<p className="text-sm text-gray-500 mb-3">
													Uploaded with company registration
												</p>
												<Button
													variant="outline"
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
											</CardContent>
										</Card>
									);
								})}
							</div>
						) : (
							<Card className="py-16">
								<div className="text-center">
									<FileText className="w-16 h-16 mx-auto text-gray-300 mb-4" />
									<h3 className="text-xl font-semibold text-gray-900 mb-2">
										No Documents Available
									</h3>
									<p className="text-gray-600 max-w-md mx-auto">
										No documents have been uploaded for this company. Documents
										typically include registration certificates and licenses.
									</p>
								</div>
							</Card>
						)}
					</TabsContent>
				</Tabs>
			</div>
		</div>
	);
}

const InfoItem = ({
	label,
	value,
	icon,
}: {
	label: string;
	value: string;
	icon?: React.ReactNode;
}) => (
	<div className="space-y-1">
		<p className="text-xs font-medium text-gray-500 uppercase tracking-wider">{label}</p>
		<div className="flex items-center gap-2">
			{icon}
			<p className="font-medium text-gray-900 break-words">{value}</p>
		</div>
	</div>
);

function formatFileType(fileType: string): string {
	const typeMap: Record<string, string> = {
		certificateOfIncorporation: "Certificate of Incorporation",
		tradingLicense: "Trading License",
		requestLetter: "Request Letter",
		companyForm7: "Company Form 7",
		companyForm18: "Company Form 18",
		ApplicationForms: "Application Form",
		PassportBioPage: "Passport Bio Page",
		PassportVisaPage: "Passport Visa Page",
		Images: "Profile Image",
	};
	return typeMap[fileType] || fileType;
}
