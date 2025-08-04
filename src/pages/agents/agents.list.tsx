import { useState } from "react";
import { Link } from "react-router-dom";
import { PlusCircle, Search, Users, Filter, X } from "lucide-react";
import { useAgents } from "@/hooks/useAgents";
import { DataTable } from "@/components/ui/data-table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { agentsColumns } from "@/pages/agents/agents.columns";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";

export default function AgentsList() {
	const { agents, isLoadingAllAgents } = useAgents();
	const [searchQuery, setSearchQuery] = useState("");
	const [statusFilter, setStatusFilter] = useState<"all" | "active" | "pending" | "inactive">(
		"all"
	);
	const [isFilterExpanded, setIsFilterExpanded] = useState(false);

	// Demo for status counts - in real implementation, derive from actual data
	const statusCounts = {
		active:
			agents?.data.salesAgentsData?.filter((agent) => agent.status === "ACTIVE").length || 0,
		pending:
			agents?.data.salesAgentsData?.filter((agent) => agent.status === "PENDING").length || 0,
		inactive:
			agents?.data.salesAgentsData?.filter((agent) => agent.status === "INACTIVE").length ||
			0,
	};

	const filteredAgents = agents?.data.salesAgentsData?.filter((agent) => {
		// Apply search filter
		const searchContent = [
			agent.firstName,
			agent.lastName,
			agent.msisdn,
			agent.emailAddress,
			agent.id,
			agent.status,
			agent.businessName,
		]
			.join(" ")
			.toLowerCase();

		const matchesSearch =
			searchContent.includes(searchQuery.toLowerCase()) ||
			agent.status.toLowerCase().includes(searchQuery.toLowerCase());

		// Apply status filter
		const matchesStatus =
			statusFilter === "all" ||
			(statusFilter === "active" && agent.status === "ACTIVE") ||
			(statusFilter === "pending" && agent.status === "PENDING") ||
			(statusFilter === "inactive" && agent.status === "INACTIVE");

		return matchesSearch && matchesStatus;
	});

	const activeFilterCount = (searchQuery ? 1 : 0) + (statusFilter !== "all" ? 1 : 0);

	const statCards = [
		{
			label: "Registered Today",
			value: agents?.data.totalAgentsToday || 0,
			icon: <Users className="h-5 w-5 text-primary" />,
			gradient: "from-primary/10 to-secondary/10",
			iconBg: "from-primary/20 to-secondary/20",
			textColor: "text-primary",
		},
		{
			label: "Registered This Week",
			value: agents?.data.totalAgentsThisWeek || 0,
			icon: <Users className="h-5 w-5 text-secondary" />,
			gradient: "from-secondary/10 to-secondary/5",
			iconBg: "from-secondary/20 to-secondary/10",
			textColor: "text-secondary",
		},
		{
			label: "Registered This Month",
			value: agents?.data.totalAgentsThisMonth || 0,
			icon: <Users className="h-5 w-5 text-primary/80" />,
			gradient: "from-primary/5 to-primary/10",
			iconBg: "from-primary/15 to-primary/25",
			textColor: "text-primary/80",
		},
		{
			label: "Total",
			value: agents?.data.totalSalesAgents || 0,
			icon: <Users className="h-5 w-5 text-gray-600" />,
			gradient: "from-gray-50 to-slate-50",
			iconBg: "from-gray-100 to-slate-100",
			textColor: "text-gray-700",
		},
	];

	return (
		<div className="space-y-8 animate-fade-in">
			{/* Header Section */}
			<div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 p-6 bg-gradient-to-r from-primary/5 via-white to-secondary/5 rounded-2xl border border-primary/10 shadow-sm">
				<div className="space-y-2">
					<h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
						Sales Agents
					</h1>
					<p className="text-gray-600 font-medium">
						Track and manage your network of sales agents
					</p>
				</div>

				<div className="flex gap-3">
					<Button
						variant="outline"
						className="flex items-center gap-2 px-4 py-2.5 rounded-xl border-gray-200/60 hover:border-primary/30 hover:bg-primary/5 transition-all duration-300 hover:scale-105 shadow-sm hover:shadow-md"
						onClick={() => setIsFilterExpanded(!isFilterExpanded)}
					>
						{activeFilterCount > 0 && (
							<Badge className="bg-gradient-to-r from-primary to-primary/90 text-white text-xs px-2 py-0.5 rounded-full animate-pulse">
								{activeFilterCount}
							</Badge>
						)}
						{isFilterExpanded ? (
							<X className="h-4 w-4 text-gray-600" />
						) : (
							<Filter className="h-4 w-4 text-gray-600" />
						)}
						<span className="font-medium">
							{isFilterExpanded ? "Hide Filters" : "Show Filters"}
						</span>
					</Button>

					<Button
						asChild
						className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary/80 text-white transition-all duration-300 hover:scale-105 shadow-sm hover:shadow-md"
					>
						<Link to="/agents/new">
							<PlusCircle className="h-4 w-4" />
							New Agent
						</Link>
					</Button>
				</div>
			</div>

			{/* Statistics Cards */}
			<div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
				{isLoadingAllAgents
					? Array(4)
							.fill(0)
							.map((_, index) => (
								<Card key={index} className="overflow-hidden animate-pulse">
									<Skeleton className="h-32 w-full rounded-2xl" />
								</Card>
							))
					: statCards.map((stat, index) => (
							<Card
								key={index}
								className="overflow-hidden border-gray-200/60 hover:border-gray-300/60 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-500 hover:scale-105 group"
							>
								<CardHeader
									className={`pb-3 flex flex-row items-center justify-between space-y-0 bg-gradient-to-r ${stat.gradient} border-b border-gray-100/50`}
								>
									<CardTitle className="text-sm font-semibold text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
										{stat.label}
									</CardTitle>
									<div
										className={`p-2 rounded-lg bg-gradient-to-br ${stat.iconBg} group-hover:scale-110 transition-transform duration-300`}
									>
										{stat.icon}
									</div>
								</CardHeader>
								<CardContent className="pt-4 pb-4">
									<div
										className={`text-3xl font-bold ${stat.textColor} group-hover:scale-105 transition-transform duration-300`}
									>
										{stat.value.toLocaleString()}
									</div>
								</CardContent>
							</Card>
					  ))}
			</div>

			<div className="bg-white rounded-2xl shadow-sm border border-gray-100/50 overflow-hidden hover:shadow-lg transition-all duration-500">
				{isFilterExpanded && (
					<div className="my-2 bg-gradient-to-r from-gray-50/50 to-white border-b border-gray-100/50 animate-slide-down">
						<div className="flex flex-col md:flex-row items-start justify-between gap-4 p-6">
							<div className="flex flex-col md:flex-row gap-4 w-full">
								<div className="relative w-full md:w-64">
									<Search className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
									<Input
										placeholder="Search agents..."
										value={searchQuery}
										onChange={(e) => setSearchQuery(e.target.value)}
										className="pl-10 rounded-xl border-gray-200/60 focus:border-primary/30 focus:ring-primary/20"
									/>
								</div>

								<Select
									value={statusFilter.toLowerCase()}
									onValueChange={(value) =>
										setStatusFilter(
											value as "all" | "active" | "pending" | "inactive"
										)
									}
								>
									<SelectTrigger className="w-full md:w-40 rounded-xl border-gray-200/60 focus:border-primary/30 focus:ring-primary/20">
										<SelectValue placeholder="Filter by status" />
									</SelectTrigger>
									<SelectContent>
										<SelectItem value="all">All Statuses</SelectItem>
										<SelectItem value="active">Active</SelectItem>
										<SelectItem value="pending">Pending</SelectItem>
										<SelectItem value="inactive">Inactive</SelectItem>
									</SelectContent>
								</Select>

								<Button
									variant="outline"
									onClick={() => {
										setSearchQuery("");
										setStatusFilter("all");
									}}
									className="rounded-xl border-gray-200/60 hover:border-primary/30 hover:bg-primary/5 transition-all duration-300"
								>
									Clear Filters
								</Button>
							</div>
						</div>

						{/* Status Summary */}
						<div className="flex gap-3 mb-4 px-6 flex-wrap">
							<Badge variant="outline" className="bg-white rounded-full">
								All{" "}
								<span className="ml-1 px-1.5 py-0.5 rounded-full bg-gray-100 text-gray-700 text-xs font-medium">
									{agents?.data.salesAgentsData?.length || 0}
								</span>
							</Badge>
							<Badge
								variant="outline"
								className="bg-green-50 border-green-200 text-green-700 rounded-full"
							>
								Active{" "}
								<span className="ml-1 px-1.5 py-0.5 rounded-full bg-green-100 text-green-800 text-xs font-medium">
									{statusCounts.active}
								</span>
							</Badge>
							<Badge
								variant="outline"
								className="bg-yellow-50 border-yellow-200 text-yellow-700 rounded-full"
							>
								Pending{" "}
								<span className="ml-1 px-1.5 py-0.5 rounded-full bg-yellow-100 text-yellow-800 text-xs font-medium">
									{statusCounts.pending}
								</span>
							</Badge>
							<Badge
								variant="outline"
								className="bg-red-50 border-red-200 text-red-700 rounded-full"
							>
								Inactive{" "}
								<span className="ml-1 px-1.5 py-0.5 rounded-full bg-red-100 text-red-800 text-xs font-medium">
									{statusCounts.inactive}
								</span>
							</Badge>
						</div>
					</div>
				)}

				{filteredAgents && filteredAgents.length > 0 ? (
					<DataTable
						data={filteredAgents}
						columns={agentsColumns}
						isLoading={isLoadingAllAgents}
					/>
				) : (
					<div className="text-center py-12 bg-gray-50 rounded-lg border border-dashed">
						<Users className="h-12 w-12 mx-auto text-gray-300" />
						<h3 className="mt-4 text-lg font-medium text-gray-900">No agents found</h3>
						<p className="mt-2 text-sm text-gray-500">
							{searchQuery || statusFilter !== "all"
								? "Try adjusting your search or filter criteria"
								: "Start by adding a new agent"}
						</p>
						{!searchQuery && statusFilter === "all" && (
							<Button asChild className="mt-4">
								<Link to="/agents/new">
									<PlusCircle className="h-4 w-4 mr-2" />
									Add New Agent
								</Link>
							</Button>
						)}
					</div>
				)}
			</div>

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

				@keyframes slide-down {
					from {
						opacity: 0;
						transform: translateY(-10px);
					}
					to {
						opacity: 1;
						transform: translateY(0);
					}
				}

				.animate-fade-in {
					animation: fade-in 0.6s ease-out;
				}

				.animate-slide-down {
					animation: slide-down 0.4s ease-out;
				}
			`}</style>
		</div>
	);
}
