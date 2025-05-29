import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable } from "@/components/ui/data-table";
import { Skeleton } from "@/components/ui/skeleton";
import { useAgents } from "@/hooks/useAgents";
import { useHandlerInformation } from "@/hooks/useHandlers";
import { BusinessLocation } from "@/types/agent.types";
import { Viewer } from "@react-pdf-viewer/core";
import { format } from "date-fns";
import {
	Briefcase,
	CircleCheckIcon,
	DotSquareIcon,
	Download,
	FileText,
	Hash,
	Mail,
	MapPin,
	Phone,
	TrendingUp,
	User,
	Users,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { subscriberColumns } from "./cols";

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
			default:
				return fileType;
		}
	}

	return (
		<div className="h-full flex flex-col space-y-6 mx-auto">
			<div className="flex justify-between items-center mb-2">
				<h1 className="text-2xl font-bold">
					{details?.firstName} {details?.lastName}
				</h1>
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
									{agentPerformance?.data?.registeredThisMonth || 0}
								</div>
								<p className="text-xs mt-1 text-gray-500">Total Subscribers</p>
							</CardContent>
						</Card>
					</>
				)}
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
									<div
										className={`p-2 rounded-sm ${getStatusColor(
											details?.status || ""
										)}`}
									>
										{details?.status}
									</div>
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
						<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
							{agentFiles.data &&
								agentFiles.data.map((file, index) => (
									<div key={index} className="overflow-hidden">
										<div className="p-4">
											<h4 className="font-medium mb-1">
												{getFileTypeLabel(file.fileType)}
											</h4>
											{file.fileUrl.endsWith(".pdf") ? (
												<Viewer fileUrl={file.fileUrl} plugins={[]} />
											) : (
												<img src={file.fileUrl} />
											)}
										</div>
										<div className="bg-gray-50 border-t p-2">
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
										</div>
									</div>
								))}
						</div>
					) : (
						<p className="text-gray-500 italic">No documents available</p>
					)}
				</CardContent>
			</Card>

			<Card>
				<CardHeader className="pb-2">
					<CardTitle className="text-lg font-medium flex items-center">
						<Users className="w-5 h-5 mr-2 text-blue-500" />
						Handlers List
					</CardTitle>
				</CardHeader>
				<CardContent>
					{isLoadingHandler ? (
						<div className="space-y-4">
							<Skeleton className="h-12 w-full" />
							<Skeleton className="h-12 w-full" />
							<Skeleton className="h-12 w-full" />
						</div>
					) : handlers?.data && handlers.data.length > 0 ? (
						<div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
							{handlers.data.map((handler) => (
								<Card key={handler.id} className="overflow-hidden border-gray-200">
									<div className="bg-gray-50 px-4 py-2 border-b">
										<h3 className="font-medium flex items-center">
											<User className="w-4 h-4 mr-2 text-gray-500" />
											{handler.firstName} {handler.lastName}
										</h3>
									</div>
									<CardContent className="p-4 space-y-2">
										<div className="flex items-center text-sm">
											<Mail className="w-4 h-4 mr-2 text-gray-500" />
											<span>{handler.emailAddress}</span>
										</div>
										<div className="flex items-center text-sm">
											<Phone className="w-4 h-4 mr-2 text-gray-500" />
											<span>{handler.msisdn}</span>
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
										<Button
											variant="outline"
											size="sm"
											className="w-full mt-2"
											asChild
										>
											<Link to={`/handlers/${handler.id}`}>View Details</Link>
										</Button>
									</CardContent>
								</Card>
							))}
						</div>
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
				</CardContent>
			</Card>

			<Card>
				<CardHeader className="pb-2">
					<CardTitle className="text-lg font-medium flex items-center">
						<Users className="w-5 h-5 mr-2 text-blue-500" />
						Subscribers
					</CardTitle>
				</CardHeader>
				<CardContent>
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
				</CardContent>
			</Card>
		</div>
	);
}
