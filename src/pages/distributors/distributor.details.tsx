import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable } from "@/components/ui/data-table";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useDistributors } from "@/hooks/useDistributors";
import { useHandlerInformation } from "@/hooks/useHandlers";
import { agentsColumns } from "@/pages/agents/agents.columns";
import { subscriberColumns } from "@/pages/subscribers/subscribers.columns";
import { format } from "date-fns";
import { ArrowLeft, CheckCircle, Mail, Phone, User, UserCheck, Users, XCircle } from "lucide-react";
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { toast } from "sonner";

export default function DistributorDetails() {
	const { id } = useParams();
	const {
		distributors,
		isLoadingDistributor,
		distributorReport,
		isLoadingReport,
		toggleDistributorStatus,
		isTogglingStatus,
	} = useDistributors(id);

	const { isLoadingHandler, handlers } = useHandlerInformation(id, {
		distributorId: Number(id),
	});
	const [activeTab, setActiveTab] = useState("agents");

	if (isLoadingDistributor) {
		return (
			<div className="space-y-6 p-6">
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
	const distributor = distributors?.data?.find(
		(distributor) => distributor.distributorId === Number(id)
	);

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

	return (
		<div className="space-y-6 p-6">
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
						<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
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
								This distributor doesn't have any handlers assigned yet.
							</p>
						</div>
					)}
				</CardContent>
			</Card>

			{/* Tables */}
			<Tabs defaultValue="agents" value={activeTab} onValueChange={setActiveTab}>
				<TabsList>
					<TabsTrigger value="agents">Sales Agents</TabsTrigger>
					<TabsTrigger value="subscribers">Subscribers</TabsTrigger>
				</TabsList>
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
		</div>
	);
}
