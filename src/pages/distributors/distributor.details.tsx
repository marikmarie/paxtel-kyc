import { useParams, Link } from "react-router-dom";
import { useDistributors } from "@/hooks/useDistributors";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, CheckCircle, XCircle, Users, UserCheck } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState } from "react";
import { agentsColumns } from "@/pages/agents/agents.columns";
import { DataTable } from "@/components/ui/data-table";
import { subscriberColumns } from "@/pages/subscribers/subscribers.columns";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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

			{/* Tables */}
			<Tabs defaultValue="agents" value={activeTab} onValueChange={setActiveTab}>
				<TabsList className="grid w-full grid-cols-2">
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
