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
	Clock,
	Shield,
	AlertCircle,
	CircleX,
} from "lucide-react";
import { useState } from "react";
import { Link, useParams } from "react-router-dom";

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

const agentSubscribersColumns: ColumnDef<any>[] = [
	{
		accessorKey: "subscriberMsisdn",
		header: "Phone Number",
		cell: ({ row }) => (
			<div className="text-sm text-muted-foreground">
				{row.original.subscriberMsisdn || "N/A"}
			</div>
		),
	},
	{
		accessorKey: "agentName",
		header: "Agent",
		cell: ({ row }) => {
			const firstName = row.original.agentFirstName || "";
			const lastName = row.original.agentLastName || "";
			const fullName = `${firstName} ${lastName}`.trim();
			return <div className="text-sm">{fullName || "N/A"}</div>;
		},
	},
	{
		accessorKey: "nationality",
		header: "Nationality",
		cell: ({ row }) => {
			const nationality = row.getValue("nationality") as string;
			return <div className="text-sm uppercase">{nationality?.toUpperCase() || "N/A"}</div>;
		},
	},
	{
		accessorKey: "status",
		header: "Status",
		cell: ({ row }) => {
			const status = row.getValue("status") as string;
			return (
				<Badge variant="outline" className="capitalize">
					{status || "N/A"}
				</Badge>
			);
		},
	},
	{
		accessorKey: "createdAt",
		header: "Created",
		cell: ({ row }) => {
			const created = row.getValue("createdAt") as string;
			return (
				<div className="text-sm text-muted-foreground">
					{created ? format(new Date(created), "MMM d, yyyy") : "N/A"}
				</div>
			);
		},
	},
];

interface InfoItemProps {
	label: string;
	value: string | undefined | null;
	icon?: React.ComponentType<{ className?: string }>;
	className?: string;
}

interface StatusBadgeProps {
	status: string | undefined;
}

interface ActionButtonProps {
	variant?: "primary" | "success" | "danger" | "secondary";
	size?: "sm" | "md" | "lg";
	children: React.ReactNode;
	disabled?: boolean;
	onClick?: () => void;
	"aria-label"?: string;
}

interface SectionProps {
	title: string;
	icon?: React.ComponentType<{ className?: string }>;
	children: React.ReactNode;
	className?: string;
}

const InfoItem = ({ label, value, icon: Icon, className = "" }: InfoItemProps) => (
	<div
		className={`group flex items-start gap-3 p-4 rounded-xl bg-gradient-to-br from-gray-50/80 to-white hover:from-white hover:to-gray-50/50 border border-gray-100/50 hover:border-primary/20 hover:shadow-sm transition-all duration-300 ${className}`}
		style={{
			transform: "translateZ(0)",
			backfaceVisibility: "hidden",
		}}
	>
		{Icon && (
			<div className="flex-shrink-0 p-2 rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10 group-hover:from-primary/20 group-hover:to-secondary/20 transition-all duration-300">
				<Icon
					className="w-4 h-4 text-primary group-hover:text-primary/80 transition-colors duration-300"
					aria-hidden="true"
				/>
			</div>
		)}
		<div className="min-w-0 flex-1">
			<dt className="text-sm font-medium text-gray-600 mb-1 group-hover:text-gray-700 transition-colors duration-300">
				{label}
			</dt>
			<dd className="text-sm text-gray-900 font-semibold break-words group-hover:text-gray-950 transition-colors duration-300">
				{value || <span className="text-gray-400 italic font-normal">Not provided</span>}
			</dd>
		</div>
	</div>
);

const StatusBadge = ({ status }: StatusBadgeProps) => {
	type StatusConfig = {
		bg: string;
		text: string;
		border: string;
		icon: React.ComponentType<{ className?: string }>;
		glow: string;
	};

	const getStatusConfig = (status: string | undefined): StatusConfig => {
		switch (status?.toLowerCase()) {
			case "active":
				return {
					bg: "bg-gradient-to-r from-emerald-50 to-green-50",
					text: "text-emerald-700",
					border: "border-emerald-200/60",
					icon: CircleCheckIcon,
					glow: "shadow-emerald-100",
				};
			case "pending":
				return {
					bg: "bg-gradient-to-r from-amber-50 to-yellow-50",
					text: "text-amber-700",
					border: "border-amber-200/60",
					icon: Clock,
					glow: "shadow-amber-100",
				};
			case "inactive":
			case "deactivated":
				return {
					bg: "bg-gradient-to-r from-red-50 to-rose-50",
					text: "text-red-700",
					border: "border-red-200/60",
					icon: CircleX,
					glow: "shadow-red-100",
				};
			default:
				return {
					bg: "bg-gradient-to-r from-gray-50 to-slate-50",
					text: "text-gray-700",
					border: "border-gray-200/60",
					icon: AlertCircle,
					glow: "shadow-gray-100",
				};
		}
	};

	const config = getStatusConfig(status);
	const StatusIcon = config.icon;

	return (
		<span
			className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold border ${config.bg} ${config.text} ${config.border} ${config.glow} shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105 transform`}
		>
			<StatusIcon className="w-4 h-4 animate-pulse" aria-hidden="true" />
			{status ? status.charAt(0).toUpperCase() + status.slice(1) : "Unknown"}
		</span>
	);
};

const ActionButton = ({
	variant = "primary",
	size = "sm",
	children,
	disabled = false,
	...props
}: ActionButtonProps) => {
	const baseClasses =
		"inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 transform active:scale-95 shadow-sm hover:shadow-md";

	const variants: Record<string, string> = {
		primary:
			"bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary/80 text-white focus:ring-primary/50 shadow-primary/20",
		success:
			"bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white focus:ring-emerald-500/50 shadow-emerald-200/50",
		danger: "bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white focus:ring-red-500/50 shadow-red-200/50",
		secondary:
			"bg-gradient-to-r from-secondary to-secondary/90 hover:from-secondary/90 hover:to-secondary/80 text-white focus:ring-secondary/50 shadow-secondary/20",
	};

	const sizes: Record<string, string> = {
		sm: "px-4 py-2.5 text-sm h-10",
		md: "px-5 py-3 text-sm h-11",
		lg: "px-6 py-3.5 text-base h-12",
	};

	const variantClass = variants[variant] || variants.primary;
	const sizeClass = sizes[size] || sizes.sm;

	return (
		<button
			className={`${baseClasses} ${variantClass} ${sizeClass}`}
			disabled={disabled}
			{...props}
		>
			{children}
		</button>
	);
};

const Section = ({ title, icon: Icon, children, className = "" }: SectionProps) => (
	<section
		className={`bg-white rounded-2xl shadow-sm border border-gray-100/50 overflow-hidden hover:shadow-lg transition-all duration-500 hover:border-gray-200/60 ${className}`}
		role="region"
		aria-labelledby={`section-${title.replace(/\s+/g, "-").toLowerCase()}`}
	>
		<header className="px-6 py-5 border-b border-gray-100/50 bg-gradient-to-r from-gray-50/50 via-white to-gray-50/50">
			<h2
				id={`section-${title.replace(/\s+/g, "-").toLowerCase()}`}
				className="text-lg font-bold text-gray-900 flex items-center gap-3"
			>
				{Icon && (
					<div className="p-2 rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10">
						<Icon className="w-5 h-5 text-primary" aria-hidden="true" />
					</div>
				)}
				{title}
			</h2>
		</header>
		<div className="p-6">{children}</div>
	</section>
);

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
			<div className="space-y-6 animate-pulse">
				<div className="flex justify-between items-center">
					<Skeleton className="h-8 w-64 rounded-xl" />
					<div className="flex gap-3">
						<Skeleton className="h-10 w-32 rounded-xl" />
						<Skeleton className="h-10 w-24 rounded-xl" />
						<Skeleton className="h-10 w-28 rounded-xl" />
					</div>
				</div>
				<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
					<div className="lg:col-span-2">
						<Skeleton className="h-96 w-full rounded-2xl" />
					</div>
					<div>
						<Skeleton className="h-64 w-full rounded-2xl" />
					</div>
				</div>
				<Skeleton className="h-48 w-full rounded-2xl" />
			</div>
		);
	}

	if (!agent) {
		return (
			<div className="flex items-center justify-center h-96">
				<div className="text-center animate-fade-in">
					<div className="p-6 rounded-full bg-red-50 w-fit mx-auto mb-6">
						<AlertCircle className="w-16 h-16 text-red-500" />
					</div>
					<h2 className="text-2xl font-bold text-gray-900 mb-3">Agent Not Found</h2>
					<p className="text-gray-600 max-w-md">
						The agent you're looking for doesn't exist or has been removed.
					</p>
				</div>
			</div>
		);
	}

	const details = agent ? agent : null;
	const businessLocation =
		details &&
		details?.businessLocation &&
		(JSON.parse(details?.businessLocation) as BusinessLocation);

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
			<div className="bg-white border border-gray-200/60 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-500 group hover:border-primary/20 hover:scale-105 transform">
				<div className="aspect-video bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center relative overflow-hidden">
					{isPdf ? (
						<div className="flex flex-col items-center justify-center text-gray-400 group-hover:text-primary transition-all duration-300">
							<div className="p-4 rounded-full bg-white shadow-sm group-hover:shadow-md group-hover:bg-primary/5 transition-all duration-300">
								<FileText
									className="w-12 h-12 group-hover:scale-110 transition-transform duration-300"
									aria-hidden="true"
								/>
							</div>
							<span className="text-xs font-semibold mt-2 group-hover:text-primary">
								PDF Document
							</span>
						</div>
					) : (
						<Image
							src={file.fileUrl}
							alt={file.fileType}
							className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
						/>
					)}
				</div>
				<div className="p-5">
					<h3 className="font-bold text-gray-900 mb-4 text-sm group-hover:text-primary transition-colors duration-300">
						{getFileTypeLabel(file.fileType)}
					</h3>
					<div className="flex gap-2">
						<Tooltip>
							<TooltipTrigger asChild>
								<ActionButton
									size="sm"
									onClick={() => handleFileClick(file.fileUrl)}
									aria-label={`View ${getFileTypeLabel(file.fileType)}`}
								>
									<Eye className="w-4 h-4" aria-hidden="true" />
									View
								</ActionButton>
							</TooltipTrigger>
							<TooltipContent>View {getFileTypeLabel(file.fileType)}</TooltipContent>
						</Tooltip>
						{isPdf && (
							<Tooltip>
								<TooltipTrigger asChild>
									<ActionButton
										size="sm"
										variant="secondary"
										onClick={() => handleDownload(file.fileUrl)}
										disabled={downloading}
										aria-label={`Download ${getFileTypeLabel(file.fileType)}`}
									>
										<Download
											className={`w-4 h-4 ${
												downloading ? "animate-bounce" : ""
											}`}
											aria-hidden="true"
										/>
										{downloading ? "..." : "Download"}
									</ActionButton>
								</TooltipTrigger>
								<TooltipContent>
									Download {getFileTypeLabel(file.fileType)}
								</TooltipContent>
							</Tooltip>
						)}
					</div>
				</div>
			</div>
		);
	};

	const documentCount = agentFiles?.data ? agentFiles.data.length : 0;

	return (
		<div className="space-y-8 animate-fade-in">
			{/* Header */}
			<header className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-6 p-6 bg-gradient-to-r from-primary/5 via-white to-secondary/5 rounded-2xl border border-primary/10 shadow-sm">
				<div className="flex items-center gap-4">
					<Button variant="ghost" size="icon" asChild className="rounded-xl">
						<Link to="/agents">
							<ArrowLeft className="h-4 w-4" />
						</Link>
					</Button>
					<div className="space-y-2">
						<h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
							{details?.firstName} {details?.lastName}
						</h1>
						<div className="flex items-center gap-4 flex-wrap">
							<StatusBadge status={details?.status} />
							<span className="text-sm font-medium text-gray-600 flex items-center gap-2 px-3 py-1.5 bg-white rounded-full border border-gray-200/60 shadow-sm">
								<Phone className="w-4 h-4 text-primary" aria-hidden="true" />
								{details?.msisdn}
							</span>
						</div>
					</div>
				</div>

				<div className="flex flex-wrap gap-3">
					{agent.status === "INACTIVE" ? (
						<ActionButton
							variant="success"
							onClick={() => activateAgent(Number(id))}
							aria-label="Activate agent"
						>
							<CircleCheckIcon className="w-4 h-4" aria-hidden="true" />
							Activate
						</ActionButton>
					) : (
						<ActionButton
							variant="danger"
							onClick={() => deactivateAgent(Number(id))}
							aria-label="Deactivate agent"
						>
							<DotSquareIcon className="w-4 h-4" aria-hidden="true" />
							Deactivate
						</ActionButton>
					)}
				</div>
			</header>

			{/* Performance Stats */}
			<div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
				{isLoadingAgentPerformance ? (
					Array(4)
						.fill(0)
						.map((_, index) => (
							<Card key={index} className="overflow-hidden animate-pulse">
								<Skeleton className="h-32 w-full rounded-2xl" />
							</Card>
						))
				) : (
					<>
						<Card className="overflow-hidden border-gray-200/60 hover:border-gray-300/60 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-500 hover:scale-105 group">
							<CardHeader className="pb-3 flex flex-row items-center justify-between space-y-0 bg-gradient-to-r from-primary/10 to-secondary/10 border-b border-gray-100/50">
								<CardTitle className="text-sm font-semibold text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
									Registered Today
								</CardTitle>
								<div className="p-2 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 group-hover:scale-110 transition-transform duration-300">
									<Users className="h-5 w-5 text-primary" />
								</div>
							</CardHeader>
							<CardContent className="pt-4 pb-4">
								<div className="text-3xl font-bold text-primary group-hover:scale-105 transition-transform duration-300">
									{agentPerformance?.data?.registeredToday || 0}
								</div>
								<p className="text-xs mt-1 text-gray-500">New Subscribers</p>
							</CardContent>
						</Card>

						<Card className="overflow-hidden border-gray-200/60 hover:border-gray-300/60 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-500 hover:scale-105 group">
							<CardHeader className="pb-3 flex flex-row items-center justify-between space-y-0 bg-gradient-to-r from-secondary/10 to-secondary/5 border-b border-gray-100/50">
								<CardTitle className="text-sm font-semibold text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
									Registered This Week
								</CardTitle>
								<div className="p-2 rounded-lg bg-gradient-to-br from-secondary/20 to-secondary/10 group-hover:scale-110 transition-transform duration-300">
									<TrendingUp className="h-5 w-5 text-secondary" />
								</div>
							</CardHeader>
							<CardContent className="pt-4 pb-4">
								<div className="text-3xl font-bold text-secondary group-hover:scale-105 transition-transform duration-300">
									{agentPerformance?.data?.registeredThisWeek || 0}
								</div>
								<p className="text-xs mt-1 text-gray-500">New Subscribers</p>
							</CardContent>
						</Card>

						<Card className="overflow-hidden border-gray-200/60 hover:border-gray-300/60 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-500 hover:scale-105 group">
							<CardHeader className="pb-3 flex flex-row items-center justify-between space-y-0 bg-gradient-to-r from-primary/5 to-primary/10 border-b border-gray-100/50">
								<CardTitle className="text-sm font-semibold text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
									Registered This Month
								</CardTitle>
								<div className="p-2 rounded-lg bg-gradient-to-br from-primary/15 to-primary/25 group-hover:scale-110 transition-transform duration-300">
									<TrendingUp className="h-5 w-5 text-primary/80" />
								</div>
							</CardHeader>
							<CardContent className="pt-4 pb-4">
								<div className="text-3xl font-bold text-primary/80 group-hover:scale-105 transition-transform duration-300">
									{agentPerformance?.data?.registeredThisMonth || 0}
								</div>
								<p className="text-xs mt-1 text-gray-500">New Subscribers</p>
							</CardContent>
						</Card>

						<Card className="overflow-hidden border-gray-200/60 hover:border-gray-300/60 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-500 hover:scale-105 group">
							<CardHeader className="pb-3 flex flex-row items-center justify-between space-y-0 bg-gradient-to-r from-gray-50 to-slate-50 border-b border-gray-100/50">
								<CardTitle className="text-sm font-semibold text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
									Total
								</CardTitle>
								<div className="p-2 rounded-lg bg-gradient-to-br from-gray-100 to-slate-100 group-hover:scale-110 transition-transform duration-300">
									<Users className="h-5 w-5 text-gray-600" />
								</div>
							</CardHeader>
							<CardContent className="pt-4 pb-4">
								<div className="text-3xl font-bold text-gray-700 group-hover:scale-105 transition-transform duration-300">
									{agentPerformance?.data?.totalSold || 0}
								</div>
								<p className="text-xs mt-1 text-gray-500">Total Subscribers</p>
							</CardContent>
						</Card>
					</>
				)}
			</div>

			{/* Main Content Tabs */}
			<Tabs
				defaultValue="overview"
				value={activeTab}
				onValueChange={setActiveTab}
				className="bg-white rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-500"
			>
				<TabsList className="bg-gradient-to-r from-gray-50/50 to-white border-b border-gray-100/50">
					<TabsTrigger
						value="overview"
						className="rounded-none data-[state=active]:bg-white data-[state=active]:shadow-sm"
					>
						Overview
					</TabsTrigger>
					<TabsTrigger
						value="documents"
						className="rounded-none data-[state=active]:bg-white data-[state=active]:shadow-sm"
					>
						Documents ({documentCount})
					</TabsTrigger>
					<TabsTrigger
						value="handlers"
						className="rounded-none data-[state=active]:bg-white data-[state=active]:shadow-sm"
					>
						Handlers ({handlers?.data?.length || 0})
					</TabsTrigger>
					<TabsTrigger
						value="subscribers"
						className="rounded-none data-[state=active]:bg-white data-[state=active]:shadow-sm"
					>
						Subscribers ({agentPerformance?.data?.totalSold || 0})
					</TabsTrigger>
				</TabsList>

				<TabsContent value="overview" className="mt-6">
					<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
						{/* Personal Information */}
						<Section title="Personal Information" icon={User}>
							<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
								<InfoItem
									label="Full Name"
									value={`${details?.firstName} ${details?.lastName}`}
									icon={User}
								/>
								<InfoItem
									label="Phone Number"
									value={details?.msisdn || ""}
									icon={Phone}
								/>
								<InfoItem
									label="Email Address"
									value={details?.emailAddress || ""}
									icon={Mail}
								/>
								<InfoItem
									label="Status"
									value={details?.status || ""}
									icon={Shield}
								/>
								<InfoItem label="Agent ID" value={id || ""} icon={Hash} />
							</div>
						</Section>

						{/* Business Information */}
						<Section title="Business Information" icon={Building2}>
							<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
								<InfoItem
									label="Business Name"
									value={details?.businessName || "N/A"}
									icon={Building2}
								/>
								<InfoItem
									label="TIN Number"
									value={details?.tinNumber || "N/A"}
									icon={Hash}
								/>
							</div>
						</Section>

						{/* Location Information */}
						<Section title="Business Location" icon={MapPin} className="lg:col-span-2">
							{businessLocation ? (
								<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
									<InfoItem
										label="District"
										value={businessLocation.District || "N/A"}
										icon={MapPin}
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
								<p className="text-gray-500 italic">No location data available</p>
							)}
						</Section>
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
							data={agentPerformance.data.subscribers || []}
							columns={agentSubscribersColumns}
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
				<DialogContent className="max-w-5xl h-[85vh] p-0 rounded-2xl border-0 shadow-2xl">
					<DialogHeader className="px-6 py-5 border-b border-gray-100/50 bg-gradient-to-r from-gray-50/50 to-white">
						<DialogTitle className="flex items-center justify-between text-xl font-bold">
							<span className="text-gray-900">Document Preview</span>
							<Button
								variant="ghost"
								size="sm"
								onClick={() => setSelectedFile(null)}
								className="h-9 w-9 p-0 rounded-full hover:bg-gray-100 transition-colors duration-200"
								aria-label="Close preview"
							>
								<X className="h-5 w-5" />
							</Button>
						</DialogTitle>
					</DialogHeader>
					<div className="flex-1 overflow-auto p-6">
						{selectedFile &&
							(selectedFile.endsWith(".pdf") ? (
								<PDFViewer title="Document Preview" pdfUrl={selectedFile} />
							) : (
								<div className="flex items-center justify-center h-full">
									<Image
										src={selectedFile}
										alt="Document preview"
										className="max-h-full max-w-full object-contain rounded-2xl shadow-xl"
									/>
								</div>
							))}
					</div>
				</DialogContent>
			</Dialog>

			<style>{`
				@keyframes fade-in {
					from {
						opacity: 0;
						transform: translateY(20px);
					}
					to {
						opacity: 1;
						transform: translateY(0);
					}
				}

				.animate-fade-in {
					animation: fade-in 0.6s ease-out;
				}
			`}</style>
		</div>
	);
}
