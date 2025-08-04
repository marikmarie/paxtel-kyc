import { PDFViewer } from "@/components/pdf-viewer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable } from "@/components/ui/data-table";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Image } from "@/components/ui/image";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useDistributors } from "@/hooks/useDistributors";
import { useHandlerInformation } from "@/hooks/useHandlers";
import { agentsColumns } from "@/pages/agents/agents.columns";
import { subscriberColumns } from "@/pages/subscribers/subscribers.columns";
import { ColumnDef } from "@tanstack/react-table";
import axios from "axios";
import { format } from "date-fns";
import {
	ArrowLeft,
	Building2,
	Calendar,
	CheckCircle,
	Download,
	Eye,
	FileText,
	Mail,
	MapPin,
	Phone,
	User,
	UserCheck,
	Users,
	X,
	XCircle,
} from "lucide-react";
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { toast } from "sonner";

// InfoItem component definition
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

const downloadFile = async (path: string, setDownloading: (value: boolean) => void) => {
	try {
		setDownloading(true);
		const response = await axios.get(path, { responseType: "blob" });
		const blob = new Blob([response.data], { type: "application/pdf" });
		const anchorTag = document.createElement("a");
		anchorTag.href = URL.createObjectURL(blob);
		anchorTag.download = path.split("/").pop() || "file";
		document.body.appendChild(anchorTag);
		anchorTag.click();
		document.body.removeChild(anchorTag);
		URL.revokeObjectURL(anchorTag.href);
	} catch (error) {
		console.error("Error downloading file:", error);
	} finally {
		setDownloading(false);
	}
};

export default function DistributorDetails() {
	const { id } = useParams();
	const {
		distributorDetails,
		isLoadingDistributorDetails,
		distributorReport,
		isLoadingReport,
		toggleDistributorStatus,
		isTogglingStatus,
	} = useDistributors(id);

	const { isLoadingHandler, handlers } = useHandlerInformation(id, {
		distributorId: Number(id),
	});
	const [activeTab, setActiveTab] = useState("overview");
	const [selectedFile, setSelectedFile] = useState<string | null>(null);
	const [downloading, setDownloading] = useState(false);

	if (isLoadingDistributorDetails) {
		return (
			<div className="space-y-6">
				<div className="flex items-center gap-4">
					<Skeleton className="h-8 w-8 rounded-full" />
					<Skeleton className="h-8 w-32" />
				</div>
				<div className="grid gap-4 md:grid-cols-2">
					<Skeleton className="h-32" />
					<Skeleton className="h-32" />
				</div>
			</div>
		);
	}

	const distributor = distributorDetails?.data;

	const handleToggleStatus = (action: "activate" | "deactivate") => {
		if (!distributor?.id) return;

		toggleDistributorStatus(
			{ id: distributor.id, action },
			{
				onSuccess: () => {
					toast.success(
						`Distributor ${
							action === "activate" ? "activated" : "deactivated"
						} successfully`
					);
				},
			}
		);
	};

	if (!distributor) {
		return (
			<div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
				<h2 className="text-2xl font-bold">Distributor not found</h2>
				<p className="text-gray-500">The distributor you're looking for doesn't exist.</p>
				<Button asChild>
					<Link to="/distributors">
						<ArrowLeft className="h-4 w-4 mr-2" />
						Back to Distributors
					</Link>
				</Button>
			</div>
		);
	}

	function getStatusColor(status: string) {
		switch (status.toLowerCase()) {
			case "active":
				return "bg-green-100 text-green-800";
			case "pending":
				return "bg-yellow-100 text-yellow-800";
			case "inactive":
			case "deactivated":
				return "bg-red-100 text-red-800";
			default:
				return "bg-gray-100 text-gray-800";
		}
	}

	const handleFileClick = (fileUrl: string) => {
		setSelectedFile(fileUrl);
	};

	const handleDownload = (fileUrl: string) => {
		downloadFile(fileUrl, setDownloading);
	};

	const renderFilePreview = (fileType: string, fileUrl: string) => {
		const isPdf = fileUrl.endsWith(".pdf");

		return (
			<div className="border rounded-md p-4">
				<div className="flex items-center justify-between mb-2">
					<h3 className="font-medium">{formatFileType(fileType)}</h3>
					<div className="flex gap-2">
						<Tooltip>
							<TooltipTrigger>
								<Button
									variant="ghost"
									size="icon"
									onClick={() => handleFileClick(fileUrl)}
								>
									<Eye className="h-4 w-4" />
								</Button>
							</TooltipTrigger>
							<TooltipContent>{isPdf ? "View PDF" : "View Image"}</TooltipContent>
						</Tooltip>
						{isPdf && (
							<Tooltip>
								<TooltipTrigger>
									<Button
										variant="ghost"
										size="icon"
										onClick={() => handleDownload(fileUrl)}
										disabled={downloading}
									>
										<Download className="h-4 w-4" />
									</Button>
								</TooltipTrigger>
								<TooltipContent>Download PDF</TooltipContent>
							</Tooltip>
						)}
					</div>
				</div>
				<div className="relative aspect-video">
					{isPdf ? (
						<div className="bg-gray-100 p-4 rounded-md flex items-center justify-center h-full">
							<FileText className="h-12 w-12 text-gray-400" />
						</div>
					) : (
						<Image
							src={fileUrl}
							alt={fileType}
							className="w-full h-full object-cover rounded-md"
						/>
					)}
				</div>
			</div>
		);
	};

	const formatFileType = (fileType: string): string => {
		const typeMap: Record<string, string> = {
			NationalId: "National ID",
			CompanyForm20: "Company Form 20",
			TradingLicense: "Trading License",
			BusinessOwnerPhoto: "Business Owner Photo",
			CertificateOfIncorporation: "Certificate of Incorporation",
			TaxRegistrationCertificate: "Tax Registration Certificate",
			DirectorNationalId: "Director National ID",
		};
		return typeMap[fileType] || fileType;
	};

	// Handler columns for DataTable
	const handlersColumns: ColumnDef<any>[] = [
		{
			accessorKey: "fullName",
			header: "Handler",
			cell: ({ row }) => {
				const firstName = row.original.firstName || "";
				const lastName = row.original.lastName || "";
				const fullName = `${firstName} ${lastName}`.trim();
				const initials = (firstName[0] || "") + (lastName[0] || "");

				return (
					<div className="flex items-center space-x-3 hover:text-primary transition-colors duration-200">
						<Avatar className="h-8 w-8">
							<AvatarFallback>{initials.toUpperCase() || "NA"}</AvatarFallback>
						</Avatar>
						<Link to={`/handlers/${row.original.id}`} className="hover:underline">
							<span className="text-sm font-medium">{fullName || "N/A"}</span>
						</Link>
					</div>
				);
			},
		},
		{
			accessorKey: "emailAddress",
			header: "Email Address",
			cell: ({ row }) => (
				<div className="flex items-center space-x-2 text-sm text-muted-foreground">
					<Mail className="h-4 w-4 text-primary" />
					<span>{row.original.emailAddress || "N/A"}</span>
				</div>
			),
		},
		{
			accessorKey: "msisdn",
			header: "Phone Number",
			cell: ({ row }) => (
				<div className="flex items-center space-x-2 text-sm text-muted-foreground">
					<Phone className="h-4 w-4 text-primary" />
					<span>{row.original.msisdn || "N/A"}</span>
				</div>
			),
		},
		{
			accessorKey: "role",
			header: "Role",
			cell: ({ row }) => (
				<Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200 rounded-full text-xs">
					{row.original.role || "N/A"}
				</Badge>
			),
		},
		{
			accessorKey: "status",
			header: "Status",
			cell: ({ row }) => (
				<Badge className={`${getStatusColor(row.original.status)} rounded-full`}>
					{row.original.status || "N/A"}
				</Badge>
			),
		},
		{
			accessorKey: "createdAt",
			header: "Created",
			cell: ({ row }) => {
				const created = row.original.createdAt;
				return (
					<div className="flex items-center space-x-2 text-sm text-muted-foreground">
						<Calendar className="h-4 w-4" />
						<span>{created ? format(new Date(created), "MMM d, yyyy") : "N/A"}</span>
					</div>
				);
			},
		},
	];

	const documentCount = distributor.documents ? Object.keys(distributor.documents).length : 0;

	return (
		<div className="space-y-8 animate-fade-in">
			{/* Header Section */}
			<header className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-6 p-6 bg-gradient-to-r from-primary/5 via-white to-secondary/5 rounded-2xl border border-primary/10 shadow-sm">
				<div className="flex items-center gap-4">
					<Button variant="ghost" size="icon" asChild className="rounded-xl">
						<Link to="/distributors">
							<ArrowLeft className="h-4 w-4" />
						</Link>
					</Button>
					<div className="space-y-2">
						<div className="flex items-center gap-3">
							<div className="p-2 rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10">
								<User className="h-6 w-6 text-primary" />
							</div>
							<h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
								{distributor.firstName} {distributor.lastName}
							</h1>
						</div>
						<div className="flex items-center gap-4 flex-wrap">
							<span className="text-sm font-medium text-gray-600 flex items-center gap-2 px-3 py-1.5 bg-white rounded-full border border-gray-200/60 shadow-sm">
								<Building2 className="w-4 h-4 text-primary" />
								{distributor.businessName || "No Business Name"}
							</span>
							<span className="text-sm font-medium text-gray-600 flex items-center gap-2 px-3 py-1.5 bg-white rounded-full border border-gray-200/60 shadow-sm">
								<Calendar className="w-4 h-4 text-primary" />
								Joined {format(new Date(distributor.createdAt), "MMM d, yyyy")}
							</span>
						</div>
					</div>
				</div>

				<div className="flex flex-wrap gap-3">
					<Button
						variant="outline"
						onClick={() => handleToggleStatus("activate")}
						disabled={isTogglingStatus}
						className="rounded-xl border-gray-200/60 hover:border-green-300 hover:bg-green-50 transition-all duration-300"
					>
						<CheckCircle className="h-4 w-4 mr-2" />
						Activate
					</Button>
					<Button
						variant="outline"
						onClick={() => handleToggleStatus("deactivate")}
						disabled={isTogglingStatus}
						className="rounded-xl border-gray-200/60 hover:border-red-300 hover:bg-red-50 transition-all duration-300"
					>
						<XCircle className="h-4 w-4 mr-2" />
						Deactivate
					</Button>
				</div>
			</header>

			{/* Performance Stats Cards */}
			<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
				{/* Agents Summary */}
				<Card className="overflow-hidden border-gray-200/60 hover:border-gray-300/60 rounded-2xl shadow-sm hover:shadow-lg">
					<CardHeader className="pb-3 flex flex-row items-center justify-between space-y-0 bg-gradient-to-r from-blue-500/10 to-blue-600/10 border-b border-gray-100/50">
						<CardTitle className="text-sm font-semibold text-gray-600">
							Sales Agents Summary
						</CardTitle>
						<div className="p-2 rounded-lg bg-gradient-to-br from-blue-100 to-blue-200">
							<Users className="h-5 w-5 text-blue-600" />
						</div>
					</CardHeader>
					<CardContent className="pt-4 pb-4">
						<div className="grid grid-cols-3 gap-4">
							<div className="space-y-1">
								<p className="text-xs text-gray-500">Today</p>
								<p className="text-2xl font-bold text-blue-600">
									{isLoadingReport ? (
										<Skeleton className="h-8 w-12" />
									) : (
										distributorReport?.data.salesAgentsSummary
											.totalAgentsToday || 0
									)}
								</p>
							</div>
							<div className="space-y-1">
								<p className="text-xs text-gray-500">This Week</p>
								<p className="text-2xl font-bold text-blue-600">
									{isLoadingReport ? (
										<Skeleton className="h-8 w-12" />
									) : (
										distributorReport?.data.salesAgentsSummary
											.totalAgentsThisWeek || 0
									)}
								</p>
							</div>
							<div className="space-y-1">
								<p className="text-xs text-gray-500">This Month</p>
								<p className="text-2xl font-bold text-blue-600">
									{isLoadingReport ? (
										<Skeleton className="h-8 w-12" />
									) : (
										distributorReport?.data.salesAgentsSummary
											.totalAgentsThisMonth || 0
									)}
								</p>
							</div>
						</div>
					</CardContent>
				</Card>

				{/* Subscribers Summary */}
				<Card className="overflow-hidden border-gray-200/60 hover:border-gray-300/60 rounded-2xl shadow-sm hover:shadow-lg">
					<CardHeader className="pb-3 flex flex-row items-center justify-between space-y-0 bg-gradient-to-r from-green-500/10 to-green-600/10 border-b border-gray-100/50">
						<CardTitle className="text-sm font-semibold text-gray-600">
							Subscribers Summary
						</CardTitle>
						<div className="p-2 rounded-lg bg-gradient-to-br from-green-100 to-green-200">
							<UserCheck className="h-5 w-5 text-green-600" />
						</div>
					</CardHeader>
					<CardContent className="pt-4 pb-4">
						<div className="grid grid-cols-3 gap-4">
							<div className="space-y-1">
								<p className="text-xs text-gray-500">Today</p>
								<p className="text-2xl font-bold text-green-600">
									{isLoadingReport ? (
										<Skeleton className="h-8 w-12" />
									) : (
										distributorReport?.data.subscribersSummary.totalDaily || 0
									)}
								</p>
							</div>
							<div className="space-y-1">
								<p className="text-xs text-gray-500">This Week</p>
								<p className="text-2xl font-bold text-green-600">
									{isLoadingReport ? (
										<Skeleton className="h-8 w-12" />
									) : (
										distributorReport?.data.subscribersSummary.totalWeekly || 0
									)}
								</p>
							</div>
							<div className="space-y-1">
								<p className="text-xs text-gray-500">This Month</p>
								<p className="text-2xl font-bold text-green-600">
									{isLoadingReport ? (
										<Skeleton className="h-8 w-12" />
									) : (
										distributorReport?.data.subscribersSummary.totalMonthly || 0
									)}
								</p>
							</div>
						</div>
					</CardContent>
				</Card>
			</div>

			{/* Main Content Tabs */}
			<div className="bg-white rounded-lg shadow-sm">
				<Tabs value={activeTab} onValueChange={setActiveTab}>
					<TabsList>
						<TabsTrigger value="overview">Overview</TabsTrigger>
						<TabsTrigger value="documents">Documents ({documentCount})</TabsTrigger>
						<TabsTrigger value="handlers">
							Handlers ({handlers?.data?.length || 0})
						</TabsTrigger>
						<TabsTrigger value="agents">Sales Agents</TabsTrigger>
						<TabsTrigger value="subscribers">Subscribers</TabsTrigger>
					</TabsList>

					<TabsContent value="overview" className="space-y-6">
						<div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
							{/* Personal Information */}
							<Card className="lg:col-span-1">
								<CardHeader>
									<CardTitle className="text-lg font-semibold flex items-center">
										<User className="h-5 w-5 mr-2 text-blue-600" />
										Personal Information
									</CardTitle>
								</CardHeader>
								<CardContent className="space-y-4">
									<div className="space-y-3">
										<InfoItem
											label="Full Name"
											value={`${distributor.firstName} ${distributor.lastName}`}
										/>
										<InfoItem
											label="Phone Number"
											value={distributor.msisdn}
											icon={<Phone className="h-4 w-4 text-gray-500" />}
										/>
										<InfoItem
											label="Email Address"
											value={distributor.emailAddress}
											icon={<Mail className="h-4 w-4 text-gray-500" />}
										/>
										<InfoItem label="ID Number" value={distributor.idNumber} />
									</div>
								</CardContent>
							</Card>

							{/* Business Information */}
							<Card className="lg:col-span-1">
								<CardHeader>
									<CardTitle className="text-lg font-semibold flex items-center">
										<Building2 className="h-5 w-5 mr-2 text-blue-600" />
										Business Information
									</CardTitle>
								</CardHeader>
								<CardContent className="space-y-4">
									<div className="space-y-3">
										<InfoItem
											label="Business Name"
											value={distributor.businessName || "N/A"}
										/>
										<InfoItem
											label="TIN Number"
											value={distributor.tinNumber || "N/A"}
										/>
										<InfoItem
											label="Created At"
											value={format(
												new Date(distributor.createdAt),
												"MMM d, yyyy"
											)}
											icon={<Calendar className="h-4 w-4 text-gray-500" />}
										/>
										<InfoItem
											label="Updated At"
											value={format(
												new Date(distributor.updatedAt),
												"MMM d, yyyy"
											)}
											icon={<Calendar className="h-4 w-4 text-gray-500" />}
										/>
									</div>
								</CardContent>
							</Card>

							{/* Location Information */}
							<Card className="lg:col-span-2">
								<CardHeader>
									<CardTitle className="text-lg font-semibold flex items-center">
										<MapPin className="h-5 w-5 mr-2 text-blue-600" />
										Location Information
									</CardTitle>
								</CardHeader>
								<CardContent>
									<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
										<InfoItem
											label="District"
											value={distributor.location.district || "N/A"}
										/>
										<InfoItem
											label="County"
											value={distributor.location.county || "N/A"}
										/>
										<InfoItem
											label="Subcounty"
											value={distributor.location.subcounty || "N/A"}
										/>
										<InfoItem
											label="Parish"
											value={distributor.location.parish || "N/A"}
										/>
										<InfoItem
											label="Village"
											value={distributor.location.village || "N/A"}
										/>
									</div>
								</CardContent>
							</Card>
						</div>
					</TabsContent>

					<TabsContent value="documents" className="mt-6">
						{distributor.documents && Object.keys(distributor.documents).length > 0 ? (
							<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
								{Object.entries(distributor.documents).map(
									([fileType, fileUrl]) => (
										<div key={fileType}>
											{renderFilePreview(fileType, fileUrl)}
										</div>
									)
								)}
							</div>
						) : (
							<Card className="py-16">
								<div className="text-center">
									<FileText className="w-16 h-16 mx-auto text-gray-300 mb-4" />
									<h3 className="text-xl font-semibold text-gray-900 mb-2">
										No Documents Available
									</h3>
									<p className="text-gray-600 max-w-md mx-auto">
										No documents have been uploaded for this distributor.
										Documents typically include business registration
										certificates, trading licenses, and identification
										documents.
									</p>
								</div>
							</Card>
						)}
					</TabsContent>

					<TabsContent value="handlers" className="mt-6">
						{isLoadingHandler ? (
							<div className="space-y-4">
								<Skeleton className="h-12 w-full" />
								<Skeleton className="h-12 w-full" />
								<Skeleton className="h-12 w-full" />
							</div>
						) : handlers?.data && handlers.data.length > 0 ? (
							<DataTable
								data={handlers.data}
								columns={handlersColumns}
								isLoading={isLoadingHandler}
							/>
						) : (
							<div className="text-center py-12 bg-gray-50 rounded-lg border border-dashed">
								<Users className="h-12 w-12 mx-auto text-gray-300" />
								<h3 className="mt-4 text-lg font-medium text-gray-900">
									No handlers found
								</h3>
								<p className="mt-2 text-sm text-gray-500">
									This distributor doesn't have any handlers assigned yet.
								</p>
							</div>
						)}
					</TabsContent>

					<TabsContent value="agents" className="mt-6">
						<DataTable
							data={distributorReport?.data.salesAgentsSummary.salesAgentsData || []}
							columns={agentsColumns}
							isLoading={isLoadingReport}
						/>
					</TabsContent>

					<TabsContent value="subscribers" className="mt-6">
						<DataTable
							data={distributorReport?.data.subscribersSummary.subscriberDto || []}
							columns={subscriberColumns}
							isLoading={isLoadingReport}
						/>
					</TabsContent>
				</Tabs>

				{/* File Viewer Modal */}
				<Dialog open={!!selectedFile} onOpenChange={() => setSelectedFile(null)}>
					<DialogContent className="max-w-4xl h-[80vh]">
						<DialogHeader>
							<DialogTitle className="flex items-center justify-between">
								<span>File Preview</span>
								<Button
									variant="ghost"
									size="icon"
									onClick={() => setSelectedFile(null)}
								>
									<X className="h-4 w-4" />
								</Button>
							</DialogTitle>
						</DialogHeader>
						<div className="flex-1 overflow-auto">
							{selectedFile &&
								(selectedFile.endsWith(".pdf") ? (
									<PDFViewer title="Document" pdfUrl={selectedFile} />
								) : (
									<div className="flex items-center justify-center h-full">
										<Image
											src={selectedFile}
											alt="Preview"
											className="max-h-full max-w-full object-contain"
										/>
									</div>
								))}
						</div>
					</DialogContent>
				</Dialog>
			</div>
		</div>
	);
}
