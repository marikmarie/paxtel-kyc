import { PDFViewer } from "@/components/pdf-viewer";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Image } from "@/components/ui/image";
import { Skeleton } from "@/components/ui/skeleton";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useSubscribers } from "@/hooks/useSubscribers";
import axios from "axios";
import { format } from "date-fns";
import {
	Activity,
	Calendar,
	CircleCheck,
	CircleX,
	CreditCard,
	Download,
	Eye,
	FileText,
	Flag,
	Phone,
	User,
	UserCheck,
	Wallet,
	X,
	MapPin,
	Clock,
	Shield,
	Smartphone,
	AlertCircle,
} from "lucide-react";
import { useState } from "react";
import { useParams } from "react-router-dom";

// Type definitions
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

interface DocumentPreviewProps {
	file: { fileType: string; fileUrl: string };
	onView: (file: { fileType: string; fileUrl: string }) => void;
	onDownload: (fileUrl: string) => void;
	downloading: boolean;
}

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

const InfoItem = ({ label, value, icon: Icon, className = "" }: InfoItemProps) => (
	<div
		className={`flex items-start gap-3 p-4 rounded-lg bg-gray-50/50 hover:bg-gray-50 transition-colors duration-200 ${className}`}
	>
		{Icon && <Icon className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" aria-hidden="true" />}
		<div className="min-w-0 flex-1">
			<dt className="text-sm font-medium text-gray-600 mb-1">{label}</dt>
			<dd className="text-sm text-gray-900 font-medium break-words">
				{value || <span className="text-gray-400 italic">Not provided</span>}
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
	};

	const getStatusConfig = (status: string | undefined): StatusConfig => {
		switch (status?.toLowerCase()) {
			case "active":
				return {
					bg: "bg-emerald-50",
					text: "text-emerald-700",
					border: "border-emerald-200",
					icon: CircleCheck,
				};
			case "pending":
				return {
					bg: "bg-amber-50",
					text: "text-amber-700",
					border: "border-amber-200",
					icon: Clock,
				};
			case "inactive":
			case "deactivated":
				return {
					bg: "bg-red-50",
					text: "text-red-700",
					border: "border-red-200",
					icon: CircleX,
				};
			default:
				return {
					bg: "bg-gray-50",
					text: "text-gray-700",
					border: "border-gray-200",
					icon: AlertCircle,
				};
		}
	};

	const config = getStatusConfig(status);
	const StatusIcon = config.icon;

	return (
		<span
			className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium border ${config.bg} ${config.text} ${config.border}`}
		>
			<StatusIcon className="w-3.5 h-3.5" aria-hidden="true" />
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
		"inline-flex items-center justify-center gap-2 font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

	const variants: Record<string, string> = {
		primary: "bg-primary hover:bg-primary/90 text-white focus:ring-primary/50",
		success: "bg-emerald-600 hover:bg-emerald-700 text-white focus:ring-emerald-500",
		danger: "bg-red-600 hover:bg-red-700 text-white focus:ring-red-500",
		secondary: "bg-secondary hover:bg-secondary/90 text-white focus:ring-secondary/50",
	};

	const sizes: Record<string, string> = {
		sm: "px-3 py-2 text-sm h-9",
		md: "px-4 py-2.5 text-sm h-10",
		lg: "px-6 py-3 text-base h-11",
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
		className={`bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden ${className}`}
		role="region"
		aria-labelledby={`section-${title.replace(/\s+/g, "-").toLowerCase()}`}
	>
		<header className="px-6 py-4 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-gray-50/50">
			<h2
				id={`section-${title.replace(/\s+/g, "-").toLowerCase()}`}
				className="text-lg font-semibold text-gray-900 flex items-center gap-2"
			>
				{Icon && <Icon className="w-5 h-5 text-primary" aria-hidden="true" />}
				{title}
			</h2>
		</header>
		<div className="p-6">{children}</div>
	</section>
);

const DocumentPreview = ({ file, onView, onDownload, downloading }: DocumentPreviewProps) => {
	const getFileTypeLabel = (type: string) => {
		const labels: Record<string, string> = {
			ApplicationForms: "Application Form",
			NationalIds: "National ID",
			Images: "Profile Image",
			PassportBioPage: "Passport Bio Page",
			PassportVisaPage: "Passport Visa Page",
		};
		return labels[type] || type;
	};

	const isImage = !file.fileUrl.endsWith(".pdf");
	const label = getFileTypeLabel(file.fileType);

	return (
		<div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-all duration-200 group">
			<div className="aspect-video bg-gray-50 flex items-center justify-center relative overflow-hidden">
				{isImage ? (
					<Image
						src={file.fileUrl}
						alt={label}
						className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
					/>
				) : (
					<div className="flex flex-col items-center justify-center text-gray-400 group-hover:text-gray-500 transition-colors">
						<FileText className="w-12 h-12 mb-2" aria-hidden="true" />
						<span className="text-xs font-medium">PDF Document</span>
					</div>
				)}
			</div>
			<div className="p-4">
				<h3 className="font-medium text-gray-900 mb-3 text-sm">{label}</h3>
				<div className="flex gap-2">
					<Tooltip>
						<TooltipTrigger asChild>
							<ActionButton
								size="sm"
								onClick={() => onView(file)}
								aria-label={`View ${label}`}
							>
								<Eye className="w-4 h-4" aria-hidden="true" />
								View
							</ActionButton>
						</TooltipTrigger>
						<TooltipContent>View {label}</TooltipContent>
					</Tooltip>
					{!isImage && (
						<Tooltip>
							<TooltipTrigger asChild>
								<ActionButton
									size="sm"
									onClick={() => onDownload(file.fileUrl)}
									disabled={downloading}
									aria-label={`Download ${label}`}
								>
									<Download className="w-4 h-4" aria-hidden="true" />
									{downloading ? "..." : "Download"}
								</ActionButton>
							</TooltipTrigger>
							<TooltipContent>Download {label}</TooltipContent>
						</Tooltip>
					)}
				</div>
			</div>
		</div>
	);
};

export default function SubscriberDetails() {
	const { id } = useParams<{ id: string }>();
	const {
		subscriber,
		isLoadingSubscribers,
		activateSubscriber,
		deactivateSubscriber,
		isRegisteringOnPaxSente,
		registerPaxSente,
	} = useSubscribers(Number(id));
	const [selectedFile, setSelectedFile] = useState<string | null>(null);
	const [downloading, setDownloading] = useState(false);

	const { subscriberFiles } = useSubscribers(undefined, subscriber?.subscriberMsisdn);

	if (isLoadingSubscribers) {
		return (
			<div className="max-w-7xl mx-auto p-6 space-y-6">
				<div className="flex justify-between items-center">
					<Skeleton className="h-8 w-64" />
					<div className="flex gap-3">
						<Skeleton className="h-9 w-32" />
						<Skeleton className="h-9 w-24" />
						<Skeleton className="h-9 w-28" />
					</div>
				</div>
				<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
					<div className="lg:col-span-2">
						<Skeleton className="h-96 w-full rounded-xl" />
					</div>
					<div>
						<Skeleton className="h-64 w-full rounded-xl" />
					</div>
				</div>
				<Skeleton className="h-48 w-full rounded-xl" />
			</div>
		);
	}

	if (!isLoadingSubscribers && !subscriber) {
		return (
			<div className="max-w-7xl mx-auto p-6">
				<div className="flex items-center justify-center h-96">
					<div className="text-center">
						<AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
						<h2 className="text-xl font-semibold text-gray-900 mb-2">
							Subscriber Not Found
						</h2>
						<p className="text-gray-600">
							The subscriber you're looking for doesn't exist or has been removed.
						</p>
					</div>
				</div>
			</div>
		);
	}

	const handleFileClick = (file: { fileUrl: string; fileType: string }) => {
		setSelectedFile(file.fileUrl);
	};

	const handleDownload = (fileUrl: string) => {
		downloadFile(fileUrl, setDownloading);
	};

	const handlePaxSenteRegistration = async () => {
		if (!subscriber) return;
		registerPaxSente.mutateAsync(subscriber);
	};

	return (
		<div className="space-y-8">
			{/* Header */}
			<header className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
				<div>
					<h1 className="text-3xl font-bold text-gray-900 mb-2">
						{subscriber?.givenName} {subscriber?.surname}
					</h1>
					<div className="flex items-center gap-3">
						<StatusBadge status={subscriber?.status} />
						<span className="text-sm text-gray-500 flex items-center gap-1">
							<Phone className="w-3.5 h-3.5" aria-hidden="true" />
							{subscriber?.subscriberMsisdn}
						</span>
					</div>
				</div>
				<div className="flex flex-wrap gap-3">
					<ActionButton
						variant="primary"
						onClick={handlePaxSenteRegistration}
						disabled={isRegisteringOnPaxSente}
						aria-label="Register subscriber on Pax Sente"
					>
						<Wallet className="w-4 h-4" aria-hidden="true" />
						{isRegisteringOnPaxSente ? "Registering..." : "Register Pax Sente"}
					</ActionButton>
					<ActionButton
						variant="success"
						onClick={() => activateSubscriber()}
						aria-label="Activate subscriber"
					>
						<CircleCheck className="w-4 h-4" aria-hidden="true" />
						Activate
					</ActionButton>
					<ActionButton
						variant="danger"
						onClick={() => deactivateSubscriber()}
						aria-label="Deactivate subscriber"
					>
						<CircleX className="w-4 h-4" aria-hidden="true" />
						Deactivate
					</ActionButton>
				</div>
			</header>

			{/* Main Content Grid */}
			<div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
				{/* Personal Information - Takes 2 columns on large screens */}
				<div className="lg:col-span-2">
					<Section title="Personal Information" icon={User}>
						<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
							<InfoItem
								label="Full Name"
								value={`${subscriber?.surname} ${subscriber?.givenName}`}
								icon={User}
							/>
							<InfoItem
								label="Phone Number"
								value={subscriber?.subscriberMsisdn}
								icon={Phone}
							/>
							<InfoItem label="Gender" value={subscriber?.sex} />
							<InfoItem
								label="Date of Birth"
								value={subscriber?.dateOfBirth}
								icon={Calendar}
							/>
							<InfoItem
								label="Nationality"
								value={subscriber?.nationality}
								icon={Flag}
							/>
							<InfoItem
								label="ID Type"
								value={subscriber?.idType}
								icon={CreditCard}
							/>
							<InfoItem
								label="ID Number"
								value={subscriber?.idNumber}
								icon={Shield}
							/>
						</div>
					</Section>
				</div>

				{/* Registration Information - Takes 1 column */}
				<div>
					<Section title="Registration Details" icon={Calendar}>
						<div className="space-y-4">
							<InfoItem
								label="Created At"
								value={
									subscriber?.createdAt
										? format(
												new Date(subscriber?.createdAt),
												"MMM d, yyyy 'at' h:mm a"
										  )
										: null
								}
								icon={Clock}
							/>
							<InfoItem
								label="Registered By"
								value={`${subscriber?.agentFirstName} ${subscriber?.agentLastName}`}
								icon={UserCheck}
							/>
							<InfoItem
								label="Registration Type"
								value={subscriber?.registrationType}
							/>
							<InfoItem
								label="Expiry Date"
								value={subscriber?.expirydate}
								icon={Calendar}
							/>
						</div>
					</Section>
				</div>
			</div>

			{/* Location Information */}
			<Section title="Location Information" icon={MapPin}>
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
					<InfoItem label="District" value={subscriber?.district} icon={MapPin} />
					<InfoItem label="County" value={subscriber?.county} />
					<InfoItem label="Subcounty" value={subscriber?.subcounty} />
					<InfoItem label="Parish" value={subscriber?.parish} />
					<InfoItem label="Village" value={subscriber?.village} />
				</div>
			</Section>

			{/* Handler Information */}
			<Section title="Handler Information" icon={UserCheck}>
				<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
					<InfoItem
						label="Handler Name"
						value={
							subscriber?.handlerFirstName && subscriber?.handlerLastName
								? `${subscriber?.handlerFirstName} ${subscriber?.handlerLastName}`
								: null
						}
						icon={User}
					/>
					<InfoItem
						label="Handler Number"
						value={subscriber?.handlerNumber}
						icon={Phone}
					/>
				</div>
			</Section>

			{/* SIM Information */}
			<Section title="SIM Information" icon={Smartphone}>
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
					<InfoItem label="IMSI" value={subscriber?.imsi} icon={Smartphone} />
					<InfoItem label="ICCID" value={subscriber?.iccid} icon={CreditCard} />
					<InfoItem label="Category Type" value={subscriber?.categoryType} />
					<InfoItem label="SIM Type" value={subscriber?.simType} icon={Activity} />
					{subscriber?.oldImsi && (
						<InfoItem label="Old IMSI" value={subscriber?.oldImsi} />
					)}
					{subscriber?.oldIccid && (
						<InfoItem label="Old ICCID" value={subscriber?.oldIccid} />
					)}
					{subscriber?.oldMsisdn && (
						<InfoItem label="Old MSISDN" value={subscriber?.oldMsisdn} />
					)}
				</div>
			</Section>

			{/* Documents Section */}
			{subscriberFiles?.data?.data && subscriberFiles.data.data.length > 0 && (
				<Section title="Uploaded Documents" icon={FileText}>
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
						{subscriberFiles.data.data.map(
							(file: { fileType: string; fileUrl: string }, index: number) => (
								<DocumentPreview
									key={index}
									file={file}
									onView={handleFileClick}
									onDownload={handleDownload}
									downloading={downloading}
								/>
							)
						)}
					</div>
				</Section>
			)}

			{/* File Viewer Modal */}
			<Dialog open={!!selectedFile} onOpenChange={() => setSelectedFile(null)}>
				<DialogContent className="max-w-5xl h-[85vh] p-0">
					<DialogHeader className="px-6 py-4 border-b">
						<DialogTitle className="flex items-center justify-between text-lg">
							<span>Document Preview</span>
							<Button
								variant="ghost"
								size="sm"
								onClick={() => setSelectedFile(null)}
								className="h-8 w-8 p-0"
								aria-label="Close preview"
							>
								<X className="h-4 w-4" />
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
										className="max-h-full max-w-full object-contain rounded-lg shadow-lg"
									/>
								</div>
							))}
					</div>
				</DialogContent>
			</Dialog>
		</div>
	);
}
