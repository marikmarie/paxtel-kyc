import { useState } from "react";
import { Link } from "react-router-dom";
import { PlusCircle, Search, Users } from "lucide-react";
import { useAgents } from "@/hooks/useAgents";
import { DataTable } from "@/components/ui/data-table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { columns } from "@/pages/agents/agents.columns";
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
	const [statusFilter, setStatusFilter] = useState("all");
	const [view, setView] = useState("all");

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
			.filter(Boolean)
			.join(" ")
			.toLowerCase();

		const matchesSearch = searchContent.includes(searchQuery.toLowerCase());

		// Apply status filter
		const matchesStatus = statusFilter === "all" || agent.status === statusFilter.toUpperCase();

		// Apply view filter
		let matchesView = true;
		if (view === "recent") {
			// Logic for recent agents - this is a placeholder, replace with actual logic
			const createdDate = new Date(agent.createdAt);
			const oneWeekAgo = new Date();
			oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
			matchesView = createdDate >= oneWeekAgo;
		}

		return matchesSearch && matchesStatus && matchesView;
	});

	const statCards = [
		{
			label: "Today",
			value: agents?.data.totalAgentsToday || 0,
			icon: <Users className="h-4 w-4 text-blue-500" />,
			change: "+2",
			changeType: "increase",
		},
		{
			label: "This Week",
			value: agents?.data.totalAgentsThisWeek || 0,
			icon: <Users className="h-4 w-4 text-green-500" />,
			change: "+8",
			changeType: "increase",
		},
		{
			label: "This Month",
			value: agents?.data.totalAgentsThisMonth || 0,
			icon: <Users className="h-4 w-4 text-purple-500" />,
			change: "+12",
			changeType: "increase",
		},
		{
			label: "Total",
			value: agents?.data.totalSalesAgents || 0,
			icon: <Users className="h-4 w-4 text-gray-500" />,
			change: "+5%",
			changeType: "increase",
		},
	];

	return (
		<div className="space-y-6 p-6">
			{/* Header Section */}
			<div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
				<div>
					<h1 className="text-2xl font-bold">Sales Agents</h1>
					<p className="text-sm text-gray-500">
						Track and manage your network of sales agents
					</p>
				</div>

				<Button asChild>
					<Link to="/agents/new">
						<PlusCircle className="h-4 w-4 mr-2" />
						New Agent
					</Link>
				</Button>
			</div>

			{/* Statistics Cards */}
			<div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
				{isLoadingAllAgents
					? Array(4)
							.fill(0)
							.map((_, index) => <Skeleton key={index} className="h-24 w-full" />)
					: statCards.map((stat, index) => (
							<Card key={index} className="overflow-hidden border-gray-200">
								<CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0 bg-gray-50 border-b">
									<CardTitle className="text-sm font-medium text-gray-500">
										{stat.label}
									</CardTitle>
									{stat.icon}
								</CardHeader>
								<CardContent className="pt-4">
									<div className="text-2xl font-bold">{stat.value}</div>
									<p
										className={`text-xs mt-1 ${
											stat.changeType === "increase"
												? "text-green-600"
												: "text-red-600"
										}`}
									>
										{stat.change} from previous period
									</p>
								</CardContent>
							</Card>
					  ))}
			</div>

			{/* Tabs and Filters */}
			<div className="bg-white p-4 rounded-lg border shadow-sm">
				<div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-4 gap-4">
					<div className="flex flex-col md:flex-row gap-2 w-full md:w-auto">
						<div className="relative w-full md:w-64">
							<Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
							<Input
								placeholder="Search agents..."
								value={searchQuery}
								onChange={(e) => setSearchQuery(e.target.value)}
								className="pl-8"
							/>
						</div>

						<Select value={statusFilter} onValueChange={setStatusFilter}>
							<SelectTrigger className="w-full md:w-40">
								<SelectValue placeholder="Filter by status" />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value="all">All Statuses</SelectItem>
								<SelectItem value="active">Active</SelectItem>
								<SelectItem value="pending">Pending</SelectItem>
								<SelectItem value="inactive">Inactive</SelectItem>
							</SelectContent>
						</Select>
					</div>
				</div>

				{/* Status Summary */}
				<div className="flex gap-3 mb-4 flex-wrap">
					<Badge variant="outline" className="bg-white">
						All{" "}
						<span className="ml-1 px-1.5 py-0.5 rounded-full bg-gray-100 text-gray-700 text-xs font-medium">
							{agents?.data.salesAgentsData?.length || 0}
						</span>
					</Badge>
					<Badge
						variant="outline"
						className="bg-green-50 border-green-200 text-green-700"
					>
						Active{" "}
						<span className="ml-1 px-1.5 py-0.5 rounded-full bg-green-100 text-green-800 text-xs font-medium">
							{statusCounts.active}
						</span>
					</Badge>
					<Badge
						variant="outline"
						className="bg-yellow-50 border-yellow-200 text-yellow-700"
					>
						Pending{" "}
						<span className="ml-1 px-1.5 py-0.5 rounded-full bg-yellow-100 text-yellow-800 text-xs font-medium">
							{statusCounts.pending}
						</span>
					</Badge>
					<Badge variant="outline" className="bg-red-50 border-red-200 text-red-700">
						Inactive{" "}
						<span className="ml-1 px-1.5 py-0.5 rounded-full bg-red-100 text-red-800 text-xs font-medium">
							{statusCounts.inactive}
						</span>
					</Badge>
				</div>

				{filteredAgents && filteredAgents.length > 0 ? (
					<DataTable
						data={filteredAgents}
						columns={columns}
						isLoading={isLoadingAllAgents}
					/>
				) : (
					<div className="text-center py-12 bg-gray-50 rounded-lg border border-dashed">
						<Users className="h-12 w-12 mx-auto text-gray-300" />
						<h3 className="mt-4 text-lg font-medium text-gray-900">No agents found</h3>
						<p className="mt-2 text-sm text-gray-500">
							{searchQuery
								? "Try adjusting your search or filter criteria"
								: "Start by adding a new agent"}
						</p>
						{!searchQuery && (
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
		</div>
	);
}
