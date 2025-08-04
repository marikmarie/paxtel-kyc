import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable } from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useAdmins } from "@/hooks/useAdmins";
import { createColumns } from "@/pages/admins/admins.columns";
import { PlusCircle, Search, Users, Shield, UserCheck, UserX, Filter, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function AdminsList() {
	const { admins, isLoadingAllAdmins, activateAdmin, deactivateAdmin } = useAdmins();
	const [searchQuery, setSearchQuery] = useState("");
	const [statusFilter, setStatusFilter] = useState("all");
	const [isFilterExpanded, setIsFilterExpanded] = useState(false);

	const statusCounts = {
		active: admins?.data?.filter((admin) => admin.status === "ACTIVE").length || 0,
		inactive: admins?.data?.filter((admin) => admin.status === "INACTIVE").length || 0,
	};

	const filteredAdmins = admins?.data?.filter((admin) => {
		const searchContent = [
			admin.firstName,
			admin.lastName,
			admin.msisdn,
			admin.emailAddress,
			admin.id,
			admin.status,
			admin.role,
		]
			.filter(Boolean)
			.join(" ")
			.toLowerCase();

		const matchesSearch = searchContent.includes(searchQuery.toLowerCase());

		const matchesStatus = statusFilter === "all" || admin.status === statusFilter.toUpperCase();

		return matchesSearch && matchesStatus;
	});

	const columns = createColumns(activateAdmin, deactivateAdmin);

	// Calculate active filter count
	const activeFilterCount = (searchQuery ? 1 : 0) + (statusFilter !== "all" ? 1 : 0);

	// Statistics cards configuration
	const statCards = [
		{
			title: "Total Admins",
			value: admins?.data?.length || 0,
			description: "All administrators",
			gradient: "from-blue-500/10 to-blue-600/10",
			iconBg: "from-blue-100 to-blue-200",
			textColor: "text-blue-600",
			icon: Users,
		},
		{
			title: "Active Admins",
			value: statusCounts.active,
			description: "Currently active",
			gradient: "from-emerald-500/10 to-emerald-600/10",
			iconBg: "from-emerald-100 to-emerald-200",
			textColor: "text-emerald-600",
			icon: UserCheck,
		},
		{
			title: "Inactive Admins",
			value: statusCounts.inactive,
			description: "Currently inactive",
			gradient: "from-red-500/10 to-red-600/10",
			iconBg: "from-red-100 to-red-200",
			textColor: "text-red-600",
			icon: UserX,
		},
	];

	const clearFilters = () => {
		setSearchQuery("");
		setStatusFilter("all");
	};

	return (
		<div className="space-y-8 animate-fade-in">
			{/* Header Section */}
			<header className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-6 p-6 bg-gradient-to-r from-primary/5 via-white to-secondary/5 rounded-2xl border border-primary/10 shadow-sm">
				<div className="space-y-2">
					<div className="flex items-center gap-3">
						<div className="p-2 rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10">
							<Shield className="h-6 w-6 text-primary" />
						</div>
						<h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
							Administrators
						</h1>
					</div>
					<p className="text-gray-600">
						Manage system administrators and their permissions
					</p>
				</div>

				<Button asChild className="rounded-xl bg-primary hover:bg-primary/90 shadow-sm">
					<Link to="/admins/new">
						<PlusCircle className="h-4 w-4 mr-2" />
						Add Admin
					</Link>
				</Button>
			</header>

			{/* Statistics Cards */}
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
				{isLoadingAllAdmins
					? Array(3)
							.fill(0)
							.map((_, index) => (
								<Card
									key={index}
									className="overflow-hidden border-gray-200/60 rounded-2xl shadow-sm"
								>
									<CardHeader className="pb-3 bg-gradient-to-r from-gray-50 to-gray-100/50 border-b border-gray-100/50">
										<Skeleton className="h-4 w-24" />
									</CardHeader>
									<CardContent className="pt-4">
										<Skeleton className="h-8 w-16 mb-2" />
										<Skeleton className="h-3 w-20" />
									</CardContent>
								</Card>
							))
					: statCards.map((card, index) => (
							<Card
								key={index}
								className="overflow-hidden border-gray-200/60 hover:border-gray-300/60 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-500 hover:scale-105 group"
							>
								<CardHeader className="pb-3 flex flex-row items-center justify-between space-y-0 bg-gradient-to-r from-gray-50 to-gray-100/50 border-b border-gray-100/50">
									<CardTitle className="text-sm font-semibold text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
										{card.title}
									</CardTitle>
									<div
										className={`p-2 rounded-lg bg-gradient-to-br ${card.iconBg} group-hover:scale-110 transition-transform duration-300`}
									>
										<card.icon className={`h-5 w-5 ${card.textColor}`} />
									</div>
								</CardHeader>
								<CardContent className="pt-4 pb-4">
									<div className="space-y-1">
										<p
											className={`text-2xl font-bold ${card.textColor} group-hover:scale-105 transition-transform duration-300`}
										>
											{card.value}
										</p>
										<p className="text-xs text-gray-500">{card.description}</p>
									</div>
								</CardContent>
							</Card>
					  ))}
			</div>

			{/* Filter Controls */}
			<Card className="overflow-hidden border-gray-200/60 rounded-2xl shadow-sm">
				<CardHeader className="pb-4 bg-gradient-to-r from-gray-50 to-gray-100/50 border-b border-gray-100/50">
					<div className="flex items-center justify-between">
						<CardTitle className="text-lg font-semibold text-gray-700 flex items-center">
							<Filter className="w-5 h-5 mr-2 text-primary" />
							Filters & Search
							{activeFilterCount > 0 && (
								<Badge
									variant="secondary"
									className="ml-2 bg-primary/10 text-primary border-primary/20"
								>
									{activeFilterCount} active
								</Badge>
							)}
						</CardTitle>
						<Button
							variant="ghost"
							size="sm"
							onClick={() => setIsFilterExpanded(!isFilterExpanded)}
							className="text-gray-500 hover:text-gray-700"
						>
							{isFilterExpanded ? (
								<X className="h-4 w-4" />
							) : (
								<Filter className="h-4 w-4" />
							)}
						</Button>
					</div>
				</CardHeader>

				{isFilterExpanded && (
					<CardContent className="p-6 animate-slide-down">
						<div className="flex flex-col md:flex-row gap-4">
							<div className="relative flex-1">
								<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
								<Input
									placeholder="Search admins by name, email, phone..."
									value={searchQuery}
									onChange={(e) => setSearchQuery(e.target.value)}
									className="pl-10 rounded-xl border-gray-200/60 focus:border-primary/30 focus:ring-primary/20"
								/>
							</div>

							<Select value={statusFilter} onValueChange={setStatusFilter}>
								<SelectTrigger className="w-full md:w-48 rounded-xl border-gray-200/60 focus:border-primary/30 focus:ring-primary/20">
									<SelectValue placeholder="Filter by status" />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value="all">All Statuses</SelectItem>
									<SelectItem value="active">Active</SelectItem>
									<SelectItem value="inactive">Inactive</SelectItem>
								</SelectContent>
							</Select>

							{activeFilterCount > 0 && (
								<Button
									variant="outline"
									onClick={clearFilters}
									className="rounded-xl border-gray-200/60 hover:border-red-300 hover:bg-red-50 transition-all duration-300"
								>
									<X className="h-4 w-4 mr-2" />
									Clear Filters
								</Button>
							)}
						</div>

						{/* Status Summary */}
						<div className="flex gap-3 mt-4 flex-wrap">
							<Badge variant="outline" className="bg-white border-gray-200/60">
								All{" "}
								<span className="ml-1 px-1.5 py-0.5 rounded-full bg-gray-100 text-gray-700 text-xs font-medium">
									{admins?.data?.length || 0}
								</span>
							</Badge>
							<Badge
								variant="outline"
								className="bg-emerald-50 border-emerald-200/60 text-emerald-700"
							>
								Active{" "}
								<span className="ml-1 px-1.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-medium">
									{statusCounts.active}
								</span>
							</Badge>
							<Badge
								variant="outline"
								className="bg-red-50 border-red-200/60 text-red-700"
							>
								Inactive{" "}
								<span className="ml-1 px-1.5 py-0.5 rounded-full bg-red-100 text-red-800 text-xs font-medium">
									{statusCounts.inactive}
								</span>
							</Badge>
						</div>
					</CardContent>
				)}
			</Card>

			{/* Data Table */}
			<Card className="overflow-hidden border-gray-200/60 rounded-2xl shadow-sm">
				<CardContent className="p-0">
					{filteredAdmins && filteredAdmins.length > 0 ? (
						<DataTable
							data={filteredAdmins}
							columns={columns}
							isLoading={isLoadingAllAdmins}
						/>
					) : (
						<div className="text-center py-16 bg-gradient-to-br from-gray-50/50 to-white rounded-2xl border border-dashed border-gray-200/60">
							<Shield className="h-16 w-16 mx-auto text-gray-300 mb-4" />
							<h3 className="text-xl font-semibold text-gray-900 mb-2">
								No administrators found
							</h3>
							<p className="text-gray-500 mb-6 max-w-md mx-auto">
								{searchQuery
									? "Try adjusting your search or filter criteria to find what you're looking for."
									: "Get started by adding your first system administrator."}
							</p>
							{!searchQuery && (
								<Button
									asChild
									className="rounded-xl bg-primary hover:bg-primary/90 shadow-sm"
								>
									<Link to="/admins/new">
										<PlusCircle className="h-4 w-4 mr-2" />
										Add New Administrator
									</Link>
								</Button>
							)}
						</div>
					)}
				</CardContent>
			</Card>
		</div>
	);
}

// CSS animations
const styles = `
@keyframes fade-in {
	from {
		opacity: 0;
		transform: translateY(10px);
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
	animation: fade-in 0.5s ease-out;
}

.animate-slide-down {
	animation: slide-down 0.3s ease-out;
}
`;

// Inject styles
if (typeof document !== "undefined") {
	const styleSheet = document.createElement("style");
	styleSheet.textContent = styles;
	document.head.appendChild(styleSheet);
}
