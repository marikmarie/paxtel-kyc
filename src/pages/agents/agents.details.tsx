import { useParams } from "react-router-dom";
import { useAgents } from "@/hooks/useAgents";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { BusinessLocation } from "@/types/agent.types";
import {
	Trash2,
	MapPin,
	User,
	Briefcase,
	Hash,
	Phone,
	Mail,
	ActivityIcon,
	FileText,
	Download,
} from "lucide-react";
import { format } from "date-fns";

export default function AgentDetailsPage() {
	const { id } = useParams<{ id: string }>();
	const { agent, isLoadingAgent, deactivateAgent, activateAgent } = useAgents(Number(id));

	const { agentFiles, isLoadingFiles } = useAgents(Number(id), agent?.result[0]?.msisdn || "");

	if (isLoadingAgent) {
		return (
			<div className="p-6 space-y-6">
				<Skeleton className="h-12 w-1/3 mb-4" />
				<Skeleton className="h-64 w-full" />
				<Skeleton className="h-48 w-full" />
			</div>
		);
	}

	if (!agent || !agent.result.length) {
		return (
			<div className="flex items-center justify-center h-64">
				<div className="">
					<p className="text-center text-red-500 font-medium">Agent not found</p>
					<p className="text-center text-red-500 font-medium">No agent details found</p>
				</div>
			</div>
		);
	}

	const details = agent.result.length > 0 ? agent.result[0] : null;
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
			default:
				return fileType;
		}
	}

	return (
		<div className="h-full flex flex-col space-y-6 mx-auto">
			<div className="flex justify-between items-center mb-2">
				<h1 className="text-2xl font-bold">Agent Profile</h1>
				<div className="flex gap-2">
					<Button
						variant="outline"
						size="sm"
						className="flex items-center"
						onClick={() => activateAgent(Number(id))}
					>
						<ActivityIcon className="w-4 h-4 mr-2" /> Activate
					</Button>
					<Button
						variant="destructive"
						size="sm"
						className="flex items-center"
						onClick={() => deactivateAgent(Number(id))}
					>
						<Trash2 className="w-4 h-4 mr-2" /> Deactivate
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
						<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
							<div className="space-y-2">
								<div className="flex items-center">
									<span className="w-32 text-gray-500 font-medium">
										Full Name:
									</span>
									<span>
										{details?.firstName} {details?.lastName}
									</span>
								</div>
								<div className="flex items-center">
									<span className="w-32 text-gray-500 font-medium">
										Phone Number:
									</span>
									<div className="flex items-center">
										<Phone className="w-4 h-4 mr-1 text-gray-500" />
										<span>{details?.msisdn}</span>
									</div>
								</div>
							</div>
							<div className="space-y-2">
								<div className="flex items-center">
									<span className="w-32 text-gray-500 font-medium">Status:</span>
									<Badge className={`${getStatusColor(details?.status || "")}`}>
										{details?.status}
									</Badge>
								</div>
								<div className="flex items-center">
									<span className="w-32 text-gray-500 font-medium">ID:</span>
									<span className="text-gray-600 text-sm">{id}</span>
								</div>
							</div>
						</div>
					</CardContent>
				</Card>

				<Card>
					<CardHeader className="pb-2">
						<CardTitle className="text-lg font-medium flex items-center">
							<MapPin className="w-5 h-5 mr-2 text-blue-500" />
							Business Location
						</CardTitle>
					</CardHeader>
					<CardContent>
						{businessLocation ? (
							<div className="space-y-2">
								<div className="flex items-start">
									<span className="w-24 text-gray-500 font-medium">Address:</span>
									<span>
										{businessLocation.District}, {businessLocation.Parish},{" "}
										{businessLocation.Village}
									</span>
								</div>
							</div>
						) : (
							<p className="text-gray-500 italic">No location data available</p>
						)}
					</CardContent>
				</Card>
			</div>

			<Card>
				<CardHeader className="pb-2">
					<CardTitle className="text-lg font-medium flex items-center">
						<Briefcase className="w-5 h-5 mr-2 text-blue-500" />
						Business Details
					</CardTitle>
				</CardHeader>
				<CardContent>
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						<div className="flex items-center">
							<span className="w-32 text-gray-500 font-medium">Business Name:</span>
							<span className="font-medium">{details?.businessName}</span>
						</div>
						<div className="flex items-center">
							<span className="w-32 text-gray-500 font-medium">TIN Number:</span>
							<div className="flex items-center">
								<Hash className="w-4 h-4 mr-1 text-gray-500" />
								<span>{details?.tinNumber}</span>
							</div>
						</div>
					</div>
				</CardContent>
			</Card>

			<Card>
				<CardHeader className="pb-2">
					<CardTitle className="text-lg font-medium flex items-center">
						<FileText className="w-5 h-5 mr-2 text-blue-500" />
						Agent Documents
					</CardTitle>
				</CardHeader>
				<CardContent>
					{isLoadingFiles ? (
						<div className="space-y-4">
							<Skeleton className="h-12 w-full" />
							<Skeleton className="h-12 w-full" />
							<Skeleton className="h-12 w-full" />
						</div>
					) : agentFiles?.data && agentFiles.data.length > 0 ? (
						<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
							{agentFiles.data.map((file, index) => (
								<div
									key={index}
									className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors"
								>
									<div className="flex items-center gap-3">
										<FileText className="w-5 h-5 text-gray-500" />
										<div>
											<p className="font-medium">
												{getFileTypeLabel(file.fileType)}
											</p>
											<p className="text-sm text-gray-500">
												{file.fileUrl.split("/").pop()}
											</p>
										</div>
									</div>
									<a
										href={file.fileUrl}
										target="_blank"
										rel="noopener noreferrer"
										className="p-2 hover:bg-gray-100 rounded-full transition-colors"
									>
										<Download className="w-4 h-4 text-gray-500" />
									</a>
								</div>
							))}
						</div>
					) : (
						<p className="text-gray-500 italic">No documents available</p>
					)}
				</CardContent>
			</Card>

			{details?.handlers && details?.handlers.length > 0 && (
				<Card>
					<CardHeader className="pb-2">
						<CardTitle className="text-lg font-medium flex items-center">
							<User className="w-5 h-5 mr-2 text-blue-500" />
							Handlers ({details?.handlers.length})
						</CardTitle>
					</CardHeader>
					<CardContent>
						<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
							{details?.handlers.map((handler, index) => (
								<Card key={index} className="overflow-hidden border-gray-200">
									<div className="bg-gray-50 px-4 py-2 border-b">
										<h3 className="font-medium flex items-center">
											{handler.firstName} {handler.lastName}
										</h3>
									</div>
									<CardContent className="p-4 space-y-2">
										<div className="flex items-center text-sm">
											<Mail className="w-4 h-4 mr-2 text-gray-500" />
											<span>{handler.emailAddress}</span>
										</div>
										<div className="flex items-center justify-between">
											<span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded text-xs">
												{handler.role}
											</span>
											<Badge
												className={`${getStatusColor(
													handler.status
												)} text-xs`}
											>
												{handler.status}
											</Badge>
										</div>
										<div className="text-xs text-gray-500">
											Created:{" "}
											{handler.createdAt
												? format(new Date(handler.createdAt), "MMM d, yyyy")
												: "N/A"}
										</div>
									</CardContent>
								</Card>
							))}
						</div>
					</CardContent>
				</Card>
			)}
		</div>
	);
}
