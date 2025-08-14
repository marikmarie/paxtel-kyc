import { PDFViewer } from "@/components/pdf-viewer";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Image } from "@/components/ui/image";
import { Skeleton } from "@/components/ui/skeleton";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { useSubscribers } from "@/hooks/useSubscribers";
import axios from "axios";
import { format } from "date-fns";
import {
	Activity,
	AlertCircle,
	Calendar,
	CircleCheck,
	CircleX,
	Clock,
	CreditCard,
	Download,
	Eye,
	FileText,
	Flag,
	MapPin,
	Phone,
	Shield,
	Smartphone,
	User,
	UserCheck,
	Wallet,
	X,
} from "lucide-react";
import { useState } from "react";
import { useParams } from "react-router-dom";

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
					icon: CircleCheck,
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
			className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold border ${config.bg} ${config.text} ${config.border} ${config.glow} shadow-sm hover:shadow-md transition-all duration-300  transform`}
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
		"inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed  transform active:scale-95 shadow-sm hover:shadow-md";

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
		<div className="bg-white border border-gray-200/60 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-500 group hover:border-primary/20  transform">
			<div className="aspect-video bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center relative overflow-hidden">
				{isImage ? (
					<Image
						src={file.fileUrl}
						alt={label}
						className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
					/>
				) : (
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
				)}
			</div>
			<div className="p-5">
				<h3 className="font-bold text-gray-900 mb-4 text-sm group-hover:text-primary transition-colors duration-300">
					{label}
				</h3>
				<div className="flex gap-2">
					<TooltipProvider>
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
										variant="secondary"
										onClick={() => onDownload(file.fileUrl)}
										disabled={downloading}
										aria-label={`Download ${label}`}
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
								<TooltipContent>Download {label}</TooltipContent>
							</Tooltip>
						)}
					</TooltipProvider>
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

	if (!isLoadingSubscribers && !subscriber) {
		return (
			<div className="flex items-center justify-center h-96">
				<div className="text-center animate-fade-in">
					<div className="p-6 rounded-full bg-red-50 w-fit mx-auto mb-6">
						<AlertCircle className="w-16 h-16 text-red-500" />
					</div>
					<h2 className="text-2xl font-bold text-gray-900 mb-3">Subscriber Not Found</h2>
					<p className="text-gray-600 max-w-md">
						The subscriber you're looking for doesn't exist or has been removed.
					</p>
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
		<div className="space-y-8 animate-fade-in">
			{/* Header */}
			<header className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-6 p-6 bg-gradient-to-r from-primary/5 via-white to-secondary/5 rounded-2xl border border-primary/10 shadow-sm">
				<div className="space-y-4">
					<h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
						{subscriber?.givenName} {subscriber?.surname}
					</h1>
					<div className="flex items-center gap-4 flex-wrap">
						<StatusBadge status={subscriber?.status} />
						<span className="text-sm font-medium text-gray-600 flex items-center gap-2 px-3 py-1.5 bg-white rounded-full border border-gray-200/60 shadow-sm">
							<Phone className="w-4 h-4 text-primary" aria-hidden="true" />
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
						<Wallet
							className={`w-4 h-4 ${isRegisteringOnPaxSente ? "animate-spin" : ""}`}
							aria-hidden="true"
						/>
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
							<InfoItem
								label="Alternative Number"
								value={subscriber?.alternativeNumber}
								icon={Phone}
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
