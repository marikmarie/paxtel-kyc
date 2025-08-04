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
			header: "Name",
			cell: ({ row }) => (
				<span>
					{row.original.firstName} {row.original.lastName}
				</span>
			),
		},
		{
			accessorKey: "emailAddress",
			header: "Email",
			cell: ({ row }) => row.original.emailAddress,
		},
		{
			accessorKey: "msisdn",
			header: "Phone",
			cell: ({ row }) => row.original.msisdn,
		},
		{
			accessorKey: "role",
			header: "Role",
			cell: ({ row }) => (
				<span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded text-xs">
					{row.original.role}
				</span>
			),
		},
		{
			accessorKey: "status",
			header: "Status",
			cell: ({ row }) => (
				<Badge className={getStatusColor(row.original.status)}>{row.original.status}</Badge>
			),
		},
		{
			accessorKey: "createdAt",
			header: "Created",
			cell: ({ row }) =>
				row.original.createdAt
					? format(new Date(row.original.createdAt), "MMM d, yyyy")
					: "N/A",
		},
		{
			id: "actions",
			header: "",
			cell: ({ row }) => (
				<Button variant="outline" size="sm" asChild>
					<Link to={`/handlers/${row.original.id}`}>View Details</Link>
				</Button>
			),
		},
	];

	const documentCount = distributor.documents ? Object.keys(distributor.documents).length : 0;

	return (
		<div className="space-y-6">
			<div className="flex items-center justify-between">
				<div className="flex items-center gap-4">
					<Button variant="ghost" size="icon" asChild>
						<Link to="/distributors">
							<ArrowLeft className="h-4 w-4" />
						</Link>
					</Button>
					<div>
						<h1 className="text-2xl font-bold">
							{distributor.firstName} {distributor.lastName}
						</h1>
						<p className="text-sm text-gray-500">
							Distributor Details and performance report
						</p>
					</div>
				</div>

				<div className="flex gap-2">
					<Button
						variant="outline"
						onClick={() => handleToggleStatus("activate")}
						disabled={isTogglingStatus}
					>
						<CheckCircle className="h-4 w-4 mr-2" />
						Activate
					</Button>
					<Button
						variant="outline"
						className="text-destructive"
						onClick={() => handleToggleStatus("deactivate")}
						disabled={isTogglingStatus}
					>
						<XCircle className="h-4 w-4 mr-2" />
						Deactivate
					</Button>
				</div>
			</div>

			{/* Summary Statistics */}
			<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
				{/* Agents Summary */}
				<Card>
					<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
						<CardTitle className="text-sm font-medium">Sales Agents Summary</CardTitle>
						<Users className="h-4 w-4 text-muted-foreground" />
					</CardHeader>
					<CardContent>
						<div className="grid grid-cols-3 gap-4">
							<div className="space-y-1">
								<p className="text-sm text-muted-foreground">Today</p>
								<p className="text-2xl font-bold">
									{isLoadingReport ? (
										<Skeleton className="h-8 w-12" />
									) : (
										distributorReport?.data.salesAgentsSummary
											.totalAgentsToday || 0
									)}
								</p>
							</div>
							<div className="space-y-1">
								<p className="text-sm text-muted-foreground">This Week</p>
								<p className="text-2xl font-bold">
									{isLoadingReport ? (
										<Skeleton className="h-8 w-12" />
									) : (
										distributorReport?.data.salesAgentsSummary
											.totalAgentsThisWeek || 0
									)}
								</p>
							</div>
							<div className="space-y-1">
								<p className="text-sm text-muted-foreground">
									Registered This Month
								</p>
								<p className="text-2xl font-bold">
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
				<Card>
					<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
						<CardTitle className="text-sm font-medium">Subscribers Summary</CardTitle>
						<UserCheck className="h-4 w-4 text-muted-foreground" />
					</CardHeader>
					<CardContent>
						<div className="grid grid-cols-3 gap-4">
							<div className="space-y-1">
								<p className="text-sm text-muted-foreground">Today</p>
								<p className="text-2xl font-bold">
									{isLoadingReport ? (
										<Skeleton className="h-8 w-12" />
									) : (
										distributorReport?.data.subscribersSummary.totalDaily || 0
									)}
								</p>
							</div>
							<div className="space-y-1">
								<p className="text-sm text-muted-foreground">This Week</p>
								<p className="text-2xl font-bold">
									{isLoadingReport ? (
										<Skeleton className="h-8 w-12" />
									) : (
										distributorReport?.data.subscribersSummary.totalWeekly || 0
									)}
								</p>
							</div>
							<div className="space-y-1">
								<p className="text-sm text-muted-foreground">
									Registered This Month
								</p>
								<p className="text-2xl font-bold">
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

			<Tabs defaultValue="overview" value={activeTab} onValueChange={setActiveTab}>
				<TabsList>
					<TabsTrigger value="overview">Overview</TabsTrigger>
					<TabsTrigger value="documents">Documents ({documentCount})</TabsTrigger>
					<TabsTrigger value="handlers">Handlers</TabsTrigger>
					<TabsTrigger value="agents">Sales Agents</TabsTrigger>
					<TabsTrigger value="subscribers">Subscribers</TabsTrigger>
				</TabsList>

				<TabsContent value="overview" className="mt-6">
					<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
						{/* Personal Information */}
						<Card>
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
						<Card>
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
							{Object.entries(distributor.documents).map(([fileType, fileUrl]) => (
								<div key={fileType}>{renderFilePreview(fileType, fileUrl)}</div>
							))}
						</div>
					) : (
						<Card className="py-16">
							<div className="text-center">
								<FileText className="w-16 h-16 mx-auto text-gray-300 mb-4" />
								<h3 className="text-xl font-semibold text-gray-900 mb-2">
									No Documents Available
								</h3>
								<p className="text-gray-600 max-w-md mx-auto">
									No documents have been uploaded for this distributor. Documents
									typically include business registration certificates, trading
									licenses, and identification documents.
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
