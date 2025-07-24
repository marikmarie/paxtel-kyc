import { PDFViewer } from "@/components/pdf-viewer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Image } from "@/components/ui/image";
import { Skeleton } from "@/components/ui/skeleton";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useSubscribers } from "@/hooks/useSubscribers";
import { changeCase } from "@/utils/change-case";
import axios from "axios";
import { format } from "date-fns";
import {
	ActivityIcon,
	Calendar,
	CircleCheckIcon,
	CircleXIcon,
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
} from "lucide-react";
import { useState } from "react";
import { useParams } from "react-router-dom";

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
			<div className="p-6 space-y-6">
				<Skeleton className="h-12 w-1/3 mb-4" />
				<Skeleton className="h-64 w-full" />
				<Skeleton className="h-48 w-full" />
			</div>
		);
	}

	if (!isLoadingSubscribers && !subscriber) {
		return (
			<div className="flex items-center justify-center h-64">
				<div>
					<p className="text-center text-red-500 font-medium">Subscriber not found</p>
					<p className="text-center text-red-500 font-medium">
						No subscriber details found
					</p>
				</div>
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

	const renderFilePreview = (file: { fileType: string; fileUrl: string }) => {
		switch (file.fileType) {
			case "ApplicationForms":
				return (
					<div className="border rounded-md p-4">
						<div className="flex items-center justify-between mb-2">
							<h3 className="font-medium">Application Form</h3>
							<div className="flex gap-2">
								<Tooltip>
									<TooltipTrigger>
										<Button
											variant="ghost"
											size="icon"
											onClick={() => handleFileClick(file)}
										>
											<Eye className="h-4 w-4" />
										</Button>
									</TooltipTrigger>
									<TooltipContent>View PDF</TooltipContent>
								</Tooltip>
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
							</div>
						</div>
						<div className="bg-gray-100 p-4 rounded-md flex items-center justify-center">
							<FileText className="h-12 w-12 text-gray-400" />
						</div>
					</div>
				);
			case "NationalIds":
			case "Images":
			case "PassportBioPage":
			case "PassportVisaPage":
				return (
					<div className="border rounded-md p-4">
						<div className="flex items-center justify-between mb-2">
							<h3 className="font-medium">
								{file.fileType === "NationalIds"
									? "National ID"
									: file.fileType === "Images"
									? "Profile Image"
									: file.fileType === "PassportBioPage"
									? "Passport Bio Page"
									: file.fileType === "PassportVisaPage"
									? "Passport Visa Page"
									: file.fileType}
							</h3>
							<Tooltip>
								<TooltipTrigger>
									<Button
										variant="ghost"
										size="icon"
										onClick={() => handleFileClick(file)}
									>
										<Eye className="h-4 w-4" />
									</Button>
								</TooltipTrigger>
								<TooltipContent>View Image</TooltipContent>
							</Tooltip>
						</div>
						<div className="relative aspect-video">
							<Image
								src={file.fileUrl}
								alt={file.fileType}
								className="w-full h-full object-cover rounded-md"
							/>
						</div>
					</div>
				);
			default:
				return null;
		}
	};

	return (
		<div className="h-full flex flex-col space-y-6 mx-auto">
			<div className="flex justify-between items-center mb-2">
				<h1 className="text-2xl font-bold">
					{subscriber?.givenName} {subscriber?.surname}
				</h1>
				<div className="flex gap-2">
					<Button
						variant="outline"
						size="sm"
						className="flex bg-primary text-white items-center"
						onClick={handlePaxSenteRegistration}
						disabled={isRegisteringOnPaxSente}
					>
						<Wallet className="w-4 h-4 mr-2" />
						{isRegisteringOnPaxSente ? "Registering..." : "Register Pax Sente"}
					</Button>
					<Button
						variant="outline"
						size="sm"
						className="flex items-center"
						onClick={() => activateSubscriber()}
					>
						<CircleCheckIcon className="w-4 h-4 mr-2" /> Activate
					</Button>
					<Button
						variant="destructive"
						size="sm"
						className="flex items-center"
						onClick={() => deactivateSubscriber()}
					>
						<CircleXIcon className="w-4 h-4 mr-2" /> Deactivate
					</Button>
				</div>
			</div>

			<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
				<Card className="md:col-span-2">
					<CardHeader className="pb-2">
						<CardTitle className="text-lg font-medium flex items-center">
							<User className="w-5 h-5 mr-2 text-blue-500" />
							Personal Information
						</CardTitle>
					</CardHeader>
					<CardContent>
						<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
							<div className="flex items-center">
								<span className="w-32 text-gray-500 font-medium">Full Name:</span>
								<span>
									{subscriber?.surname} {subscriber?.givenName}
								</span>
							</div>
							<div className="flex items-center">
								<span className="w-32 text-gray-500 font-medium">
									Phone Number:
								</span>
								<div className="flex items-center">
									<Phone className="w-4 h-4 mr-1 text-gray-500" />
									<span>{subscriber?.subscriberMsisdn}</span>
								</div>
							</div>
							<div className="flex items-center">
								<span className="w-32 text-gray-500 font-medium">Gender:</span>
								<span>{subscriber?.sex}</span>
							</div>
							<div className="flex items-center">
								<span className="w-32 text-gray-500 font-medium">
									Date of Birth:
								</span>
								<span>
									{subscriber?.dateOfBirth
										? format(new Date(subscriber?.dateOfBirth), "MMM d, yyyy")
										: "N/A"}
								</span>
							</div>
							<div className="flex items-center">
								<span className="w-32 text-gray-500 font-medium">District:</span>
								<span>{subscriber?.district || "N/A"}</span>
							</div>
							<div className="flex items-center">
								<span className="w-32 text-gray-500 font-medium">County:</span>
								<span>{subscriber?.county || "N/A"}</span>
							</div>
							<div className="flex items-center">
								<span className="w-32 text-gray-500 font-medium">Subcounty:</span>
								<span>{subscriber?.subcounty || "N/A"}</span>
							</div>
							<div className="flex items-center">
								<span className="w-32 text-gray-500 font-medium">Parish:</span>
								<span>{subscriber?.parish || "N/A"}</span>
							</div>
							<div className="flex items-center">
								<span className="w-32 text-gray-500 font-medium">Village:</span>
								<span>{subscriber?.village || "N/A"}</span>
							</div>
						</div>
						<div className="space-y-2">
							{subscriber?.status && (
								<div className="flex items-center">
									<span className="w-32 text-gray-500 font-medium">Status:</span>
									<div
										className={`p-2 rounded-sm ${getStatusColor(
											subscriber?.status || ""
										)}`}
									>
										{changeCase(subscriber?.status, "split")}
									</div>
								</div>
							)}
							<div className="flex items-center">
								<span className="w-32 text-gray-500 font-medium">Nationality:</span>
								<div className="flex items-center">
									<Flag className="w-4 h-4 mr-1 text-gray-500" />
									<span>{subscriber?.nationality}</span>
								</div>
							</div>
						</div>
					</CardContent>
				</Card>

				<Card>
					<CardHeader className="pb-2">
						<CardTitle className="text-lg font-medium flex items-center">
							<Calendar className="w-5 h-5 mr-2 text-blue-500" />
							Registration Information
						</CardTitle>
					</CardHeader>
					<CardContent>
						<div className="space-y-2">
							<div className="flex items-start">
								<span className="w-32 text-gray-500 font-medium">Created At:</span>
								<span>
									{subscriber?.createdAt
										? format(new Date(subscriber?.createdAt), "MMM d, yyyy")
										: "N/A"}
								</span>
							</div>
							<div className="flex items-start">
								<span className="w-32 text-gray-500 font-medium">
									Registered By:
								</span>
								<div className="flex items-center">
									<UserCheck className="w-4 h-4 mr-1 text-gray-500" />
									<span>
										{subscriber?.agentFirstName} {subscriber?.agentLastName}
									</span>
								</div>
							</div>
							<div className="flex items-start">
								<span className="w-32 text-gray-500 font-medium">
									Registration Type:
								</span>
								<span>{subscriber?.registrationType || "N/A"}</span>
							</div>
							<div className="flex items-start">
								<span className="w-32 text-gray-500 font-medium">Expiry Date:</span>
								<span>
									{subscriber?.expirydate ? subscriber?.expirydate : "N/A"}
								</span>
							</div>
						</div>
					</CardContent>
				</Card>
			</div>

			<Card>
				<CardHeader className="pb-2">
					<CardTitle className="text-lg font-medium flex items-center">
						<CreditCard className="w-5 h-5 mr-2 text-blue-500" />
						ID Information
					</CardTitle>
				</CardHeader>
				<CardContent>
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						<div className="flex items-center">
							<span className="w-32 text-gray-500 font-medium">ID Type:</span>
							<span>{subscriber?.idType}</span>
						</div>
						<div className="flex items-center">
							<span className="w-32 text-gray-500 font-medium">ID Number:</span>
							<span>{subscriber?.idNumber}</span>
						</div>
					</div>
				</CardContent>
			</Card>

			{subscriberFiles && (
				<Card>
					<CardHeader className="pb-2">
						<CardTitle className="text-lg font-medium flex items-center">
							<FileText className="w-5 h-5 mr-2 text-blue-500" />
							Uploaded Documents
						</CardTitle>
					</CardHeader>
					<CardContent>
						<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
							{subscriberFiles.data.data.map(
								(file: { fileType: string; fileUrl: string }, index: number) => (
									<div key={index}>{renderFilePreview(file)}</div>
								)
							)}
						</div>
					</CardContent>
				</Card>
			)}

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
								<PDFViewer title="Application Form" pdfUrl={selectedFile} />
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

			<Card>
				<CardHeader className="pb-2">
					<CardTitle className="text-lg font-medium flex items-center">
						<User className="w-5 h-5 mr-2 text-blue-500" />
						Handler Information
					</CardTitle>
				</CardHeader>
				<CardContent>
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						<div className="flex items-center">
							<span className="w-32 text-gray-500 font-medium">Handler Name:</span>
							<span>
								{subscriber?.handlerFirstName} {subscriber?.handlerLastName}{" "}
								{!subscriber?.handlerFirstName &&
									!subscriber?.handlerLastName &&
									"(N/A)"}
							</span>
						</div>
						<div className="flex items-center">
							<span className="w-32 text-gray-500 font-medium">Number:</span>
							<span>{subscriber?.handlerNumber || "(N/A)"}</span>
						</div>
					</div>
				</CardContent>
			</Card>

			<Card>
				<CardHeader className="pb-2">
					<CardTitle className="text-lg font-medium flex items-center">
						<ActivityIcon className="w-5 h-5 mr-2 text-blue-500" />
						SIM Information
					</CardTitle>
				</CardHeader>
				<CardContent>
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						<div className="flex items-center">
							<span className="w-32 text-gray-500 font-medium">IMSI:</span>
							<span>{subscriber?.imsi}</span>
						</div>
						<div className="flex items-center">
							<span className="w-32 text-gray-500 font-medium">ICCID:</span>
							<span>{subscriber?.iccid}</span>
						</div>
						<div className="flex items-center">
							<span className="w-32 text-gray-500 font-medium">Category Type:</span>
							<span>{subscriber?.categoryType}</span>
						</div>
						<div className="flex items-center">
							<span className="w-32 text-gray-500 font-medium">SIM Type:</span>
							<span>{subscriber?.simType}</span>
						</div>
						{subscriber?.oldImsi && (
							<div className="flex items-center">
								<span className="w-32 text-gray-500 font-medium">Old IMSI:</span>
								<span>{subscriber?.oldImsi}</span>
							</div>
						)}
						{subscriber?.oldIccid && (
							<div className="flex items-center">
								<span className="w-32 text-gray-500 font-medium">Old ICCID:</span>
								<span>{subscriber?.oldIccid}</span>
							</div>
						)}
						{subscriber?.oldMsisdn && (
							<div className="flex items-center">
								<span className="w-32 text-gray-500 font-medium">Old MSISDN:</span>
								<span>{subscriber?.oldMsisdn}</span>
							</div>
						)}
					</div>
				</CardContent>
			</Card>
		</div>
	);
}
