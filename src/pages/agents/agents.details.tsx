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
import { useAgents } from "@/hooks/useAgents";
import { useHandlerInformation } from "@/hooks/useHandlers";
import { BusinessLocation } from "@/types/agent.types";
import { ColumnDef } from "@tanstack/react-table";
import axios from "axios";
import { format } from "date-fns";
import {
	ArrowLeft,
	Building2,
	CircleCheckIcon,
	DotSquareIcon,
	Download,
	Eye,
	FileText,
	Hash,
	Mail,
	MapPin,
	Phone,
	TrendingUp,
	User,
	Users,
	X,
} from "lucide-react";
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { subscriberColumns } from "./cols";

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
		cell: ({ row }) => <Badge>{row.original.status}</Badge>,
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

export default function AgentDetailsPage() {
	const { id } = useParams<{ id: string }>();
	const {
		agent,
		isLoadingAgent,
		deactivateAgent,
		activateAgent,
		agentPerformance,
		isLoadingAgentPerformance,
	} = useAgents(Number(id));

	const { agentFiles, isLoadingFiles } = useAgents(Number(id), agent?.msisdn || "");
	const { handlers, isLoadingHandler } = useHandlerInformation(id, {
		agentId: Number(id),
	});

	const [activeTab, setActiveTab] = useState("overview");
	const [selectedFile, setSelectedFile] = useState<string | null>(null);
	const [downloading, setDownloading] = useState(false);

	if (isLoadingAgent) {
		return (
			<div className="p-6 space-y-6">
				<Skeleton className="h-12 w-1/3 mb-4" />
				<Skeleton className="h-64 w-full" />
				<Skeleton className="h-48 w-full" />
			</div>
		);
	}

	if (!agent) {
		return (
			<div className="flex items-center justify-center h-64">
				<div className="">
					<p className="text-center text-red-500 font-medium">Agent not found</p>
					<p className="text-center text-red-500 font-medium">No agent details found</p>
				</div>
			</div>
		);
	}

	const details = agent ? agent : null;
	const businessLocation =
		details &&
		details?.businessLocation &&
		(JSON.parse(details?.businessLocation) as BusinessLocation);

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

	function getFileTypeLabel(fileType: string) {
		switch (fileType) {
			case "LCLetter":
				return "LC Letter";
			case "SiteVisitReport":
				return "Site Visit Report";
			case "TradingLicense":
				return "Trading License";
			case "FingerPrint":
				return "Fingerprint";
			default:
				return fileType;
		}
	}

	const handleFileClick = (fileUrl: string) => {
		setSelectedFile(fileUrl);
	};

	const handleDownload = (fileUrl: string) => {
		downloadFile(fileUrl, setDownloading);
	};

	const renderFilePreview = (file: { fileType: string; fileUrl: string }) => {
		const isPdf = file.fileUrl.endsWith(".pdf");

		return (
			<div className="border rounded-md p-4">
				<div className="flex items-center justify-between mb-2">
					<h3 className="font-medium">{getFileTypeLabel(file.fileType)}</h3>
					<div className="flex gap-2">
						<Tooltip>
							<TooltipTrigger>
								<Button
									variant="ghost"
									size="icon"
									onClick={() => handleFileClick(file.fileUrl)}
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
										onClick={() => handleDownload(file.fileUrl)}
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
							src={file.fileUrl}
							alt={file.fileType}
							className="w-full h-full object-cover rounded-md"
						/>
					)}
				</div>
			</div>
		);
	};

	const documentCount = agentFiles?.data ? agentFiles.data.length : 0;

	return (
		<div className="h-full flex flex-col space-y-6 mx-auto">
			{/* Header */}
			<div className="flex items-center justify-between">
				<div className="flex items-center gap-4">
					<Button variant="ghost" size="icon" asChild>
						<Link to="/agents">
							<ArrowLeft className="h-4 w-4" />
						</Link>
					</Button>
					<div>
						<h1 className="text-2xl font-bold">
							{details?.firstName} {details?.lastName}
						</h1>
						<p className="text-sm text-gray-500">Agent Details and Performance</p>
					</div>
				</div>

				<div className="flex gap-2">
					{agent.status === "INACTIVE" ? (
						<Button
							variant="outline"
							size="sm"
							className="flex items-center"
							onClick={() => activateAgent(Number(id))}
						>
							<CircleCheckIcon className="w-4 h-4 mr-2" /> Activate
						</Button>
					) : (
						<Button
							variant="destructive"
							size="sm"
							className="flex items-center"
							onClick={() => deactivateAgent(Number(id))}
						>
							<DotSquareIcon className="w-4 h-4 mr-2" /> Deactivate
						</Button>
					)}
				</div>
			</div>

			{/* Performance Stats */}
			<div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
				{isLoadingAgentPerformance ? (
					Array(4)
						.fill(0)
						.map((_, index) => <Skeleton key={index} className="h-24 w-full" />)
				) : (
					<>
						<Card className="overflow-hidden border-gray-200">
							<CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0 bg-gray-50 border-b">
								<CardTitle className="text-sm font-medium text-gray-500">
									Registered Today
								</CardTitle>
								<Users className="h-4 w-4 text-blue-500" />
							</CardHeader>
							<CardContent className="pt-4">
								<div className="text-2xl font-bold">
									{agentPerformance?.data?.registeredToday || 0}
								</div>
								<p className="text-xs mt-1 text-gray-500">New Subscribers</p>
							</CardContent>
						</Card>

						<Card className="overflow-hidden border-gray-200">
							<CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0 bg-gray-50 border-b">
								<CardTitle className="text-sm font-medium text-gray-500">
									Registered This Week
								</CardTitle>
								<TrendingUp className="h-4 w-4 text-green-500" />
							</CardHeader>
							<CardContent className="pt-4">
								<div className="text-2xl font-bold">
									{agentPerformance?.data?.registeredThisWeek || 0}
								</div>
								<p className="text-xs mt-1 text-gray-500">New Subscribers</p>
							</CardContent>
						</Card>

						<Card className="overflow-hidden border-gray-200">
							<CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0 bg-gray-50 border-b">
								<CardTitle className="text-sm font-medium text-gray-500">
									Registered This Month
								</CardTitle>
								<TrendingUp className="h-4 w-4 text-purple-500" />
							</CardHeader>
							<CardContent className="pt-4">
								<div className="text-2xl font-bold">
									{agentPerformance?.data?.registeredThisMonth || 0}
								</div>
								<p className="text-xs mt-1 text-gray-500">New Subscribers</p>
							</CardContent>
						</Card>

						<Card className="overflow-hidden border-gray-200">
							<CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0 bg-gray-50 border-b">
								<CardTitle className="text-sm font-medium text-gray-500">
									Total
								</CardTitle>
								<Users className="h-4 w-4 text-gray-500" />
							</CardHeader>
							<CardContent className="pt-4">
								<div className="text-2xl font-bold">
									{agentPerformance?.data?.totalSold || 0}
								</div>
								<p className="text-xs mt-1 text-gray-500">Total Subscribers</p>
							</CardContent>
						</Card>
					</>
				)}
			</div>

			{/* Main Content Tabs */}
			<Tabs defaultValue="overview" value={activeTab} onValueChange={setActiveTab}>
				<TabsList>
					<TabsTrigger value="overview">Overview</TabsTrigger>
					<TabsTrigger value="documents">Documents ({documentCount})</TabsTrigger>
					<TabsTrigger value="handlers">Handlers</TabsTrigger>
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
										value={`${details?.firstName} ${details?.lastName}`}
									/>
									<InfoItem
										label="Phone Number"
										value={details?.msisdn || ""}
										icon={<Phone className="h-4 w-4 text-gray-500" />}
									/>
									<InfoItem
										label="Email Address"
										value={details?.emailAddress || ""}
										icon={<Mail className="h-4 w-4 text-gray-500" />}
									/>
									<InfoItem
										label="Status"
										value={details?.status || ""}
										badge={true}
										badgeColor={getStatusColor(details?.status || "")}
									/>
									<InfoItem label="Agent ID" value={id || ""} />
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
										value={details?.businessName || "N/A"}
									/>
									<InfoItem
										label="TIN Number"
										value={details?.tinNumber || "N/A"}
										icon={<Hash className="h-4 w-4 text-gray-500" />}
									/>
								</div>
							</CardContent>
						</Card>

						{/* Location Information */}
						<Card className="lg:col-span-2">
							<CardHeader>
								<CardTitle className="text-lg font-semibold flex items-center">
									<MapPin className="h-5 w-5 mr-2 text-blue-600" />
									Business Location
								</CardTitle>
							</CardHeader>
							<CardContent>
								{businessLocation ? (
									<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
										<InfoItem
											label="District"
											value={businessLocation.District || "N/A"}
										/>
										<InfoItem
											label="County"
											value={businessLocation.County || "N/A"}
										/>
										<InfoItem
											label="Subcounty"
											value={businessLocation.Subcounty || "N/A"}
										/>
										<InfoItem
											label="Parish"
											value={businessLocation.Parish || "N/A"}
										/>
										<InfoItem
											label="Village"
											value={businessLocation.Village || "N/A"}
										/>
									</div>
								) : (
									<p className="text-gray-500 italic">
										No location data available
									</p>
								)}
							</CardContent>
						</Card>
					</div>
				</TabsContent>

				<TabsContent value="documents" className="mt-6">
					{isLoadingFiles ? (
						<div className="space-y-4">
							<Skeleton className="h-12 w-full" />
							<Skeleton className="h-12 w-full" />
							<Skeleton className="h-12 w-full" />
						</div>
					) : agentFiles?.data && agentFiles.data.length > 0 ? (
						<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
							{agentFiles.data.map((file, index) => (
								<div key={index}>{renderFilePreview(file)}</div>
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
									No documents have been uploaded for this agent. Documents
									typically include trading licenses, LC letters, site visit
									reports, and fingerprints.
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
								This agent doesn't have any handlers assigned yet.
							</p>
						</div>
					)}
				</TabsContent>

				<TabsContent value="subscribers" className="mt-6">
					{isLoadingAgentPerformance ? (
						<div className="space-y-4">
							<Skeleton className="h-12 w-full" />
							<Skeleton className="h-12 w-full" />
							<Skeleton className="h-12 w-full" />
						</div>
					) : agentPerformance?.data?.subscribers &&
					  agentPerformance.data.subscribers.length > 0 ? (
						<DataTable
							data={agentPerformance.data.subscribers}
							columns={subscriberColumns}
							isLoading={isLoadingAgentPerformance}
						/>
					) : (
						<div className="text-center py-12 bg-gray-50 rounded-lg border border-dashed">
							<Users className="h-12 w-12 mx-auto text-gray-300" />
							<h3 className="mt-4 text-lg font-medium text-gray-900">
								No subscribers found
							</h3>
							<p className="mt-2 text-sm text-gray-500">
								This agent hasn't registered any subscribers yet.
							</p>
						</div>
					)}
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
	badge = false,
	badgeColor = "",
}: {
	label: string;
	value: string;
	icon?: React.ReactNode;
	badge?: boolean;
	badgeColor?: string;
}) => (
	<div className="space-y-1">
		<p className="text-xs font-medium text-gray-500 uppercase tracking-wider">{label}</p>
		<div className="flex items-center gap-2">
			{icon}
			{badge ? (
				<Badge className={badgeColor}>{value}</Badge>
			) : (
				<p className="font-medium text-gray-900 break-words">{value}</p>
			)}
		</div>
	</div>
);
