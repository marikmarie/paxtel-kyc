import { useState } from "react";
import { Link } from "react-router-dom";
import { PlusCircle, Search, Users, Filter, X } from "lucide-react";
import { useDistributors } from "@/hooks/useDistributors";
import { DataTable } from "@/components/ui/data-table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { columns } from "./distributors.columns";
import { Distributor } from "@/hooks/useDistributors";

export default function DistributorsList() {
	const { distributors, isLoadingDistributors } = useDistributors();
	const [searchQuery, setSearchQuery] = useState("");
	const [isFilterExpanded, setIsFilterExpanded] = useState(false);

	const filteredDistributors = distributors?.data?.filter((distributor: Distributor) => {
		// Apply search filter
		const searchContent = [
			distributor.firstName,
			distributor.lastName,
			distributor.msisdn,
			distributor.emailAddress,
			distributor.businessName,
			distributor.idNumber,
		]
			.filter(Boolean)
			.join(" ")
			.toLowerCase();

		const matchesSearch = searchContent.includes(searchQuery.toLowerCase());

		return matchesSearch;
	});

	const activeFilterCount = searchQuery ? 1 : 0;

	const statCards = [
		{
			label: "Total Distributors",
			value: distributors?.data?.length || 0,
			description: "All registered distributors",
			icon: <Users className="h-5 w-5" />,
			gradient: "from-blue-500 to-blue-600",
			iconBg: "from-blue-100 to-blue-200",
			textColor: "text-blue-600",
		},
	];

	return (
		<div className="space-y-8 animate-fade-in">
			{/* Header Section */}
			<div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 p-6 bg-gradient-to-r from-primary/5 via-white to-secondary/5 rounded-2xl border border-primary/10 shadow-sm">
				<div className="space-y-2">
					<h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
						Distributors
					</h1>
					<p className="text-gray-600 font-medium">
						Manage and track your distributor network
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
						<Link to="/distributors/new">
							<PlusCircle className="h-4 w-4" />
							New Distributor
						</Link>
					</Button>
				</div>
			</div>

			{/* Statistics Cards */}
			<div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
				{isLoadingDistributors ? (
					<Card className="overflow-hidden border-gray-200/60 rounded-2xl shadow-sm">
						<CardHeader className="pb-3 flex flex-row items-center justify-between space-y-0 bg-gradient-to-r from-blue-500/10 to-blue-600/10 border-b border-gray-100/50">
							<Skeleton className="h-4 w-32" />
							<Skeleton className="h-5 w-5 rounded" />
						</CardHeader>
						<CardContent className="pt-4 pb-4">
							<Skeleton className="h-8 w-16 mb-2" />
							<Skeleton className="h-3 w-24" />
						</CardContent>
					</Card>
				) : (
					statCards.map((stat, index) => (
						<Card
							key={index}
							className="overflow-hidden border-gray-200/60 hover:border-gray-300/60 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-500 group"
						>
							<CardHeader className="pb-3 flex flex-row items-center justify-between space-y-0 bg-gradient-to-r from-blue-500/10 to-blue-600/10 border-b border-gray-100/50">
								<CardTitle className="text-sm font-semibold text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
									{stat.label}
								</CardTitle>
								<div
									className={`p-2 rounded-lg bg-gradient-to-br ${stat.iconBg} transition-transform duration-300`}
								>
									<div className={stat.textColor}>{stat.icon}</div>
								</div>
							</CardHeader>
							<CardContent className="pt-4 pb-4">
								<div
									className={`text-3xl font-bold ${stat.textColor} transition-transform duration-300`}
								>
									{stat.value.toLocaleString()}
								</div>
								<p className="text-xs mt-1 text-gray-500">{stat.description}</p>
							</CardContent>
						</Card>
					))
				)}
			</div>

			{/* Search and Filters */}
			<div className="bg-white rounded-lg shadow-sm border border-gray-200/60">
				{/* Collapsible Filter Section */}
				{isFilterExpanded && (
					<div className="p-6 border-b border-gray-100 bg-gradient-to-r from-gray-50/50 to-white animate-slide-down">
						<div className="flex flex-col md:flex-row gap-4">
							<div className="relative flex-1">
								<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
								<Input
									placeholder="Search distributors by name, phone, email, business..."
									value={searchQuery}
									onChange={(e) => setSearchQuery(e.target.value)}
									className="pl-10 rounded-xl border-gray-200/60 focus:border-primary/30 focus:ring-primary/20"
								/>
							</div>
							{searchQuery && (
								<Button
									variant="outline"
									onClick={() => setSearchQuery("")}
									className="px-4 py-2 rounded-xl border-gray-200/60 hover:border-red-300 hover:bg-red-50 transition-all duration-300"
								>
									<X className="h-4 w-4 mr-2" />
									Clear Filters
								</Button>
							)}
						</div>
					</div>
				)}

				{/* Data Table */}
				<div className="p-6">
					{filteredDistributors && filteredDistributors.length > 0 ? (
						<DataTable
							data={filteredDistributors}
							columns={columns}
							isLoading={isLoadingDistributors}
						/>
					) : (
						<div className="text-center py-16">
							<Users className="h-16 w-16 mx-auto text-gray-300 mb-4" />
							<h3 className="text-xl font-semibold text-gray-900 mb-2">
								{searchQuery ? "No matching distributors" : "No distributors found"}
							</h3>
							<p className="text-gray-600 max-w-md mx-auto mb-6">
								{searchQuery
									? "Try adjusting your search criteria or clear the filters"
									: "Start by adding a new distributor to your network"}
							</p>
							{!searchQuery && (
								<Button
									asChild
									className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary/80 text-white transition-all duration-300 hover:scale-105 shadow-sm hover:shadow-md"
								>
									<Link to="/distributors/new">
										<PlusCircle className="h-4 w-4 mr-2" />
										Add New Distributor
									</Link>
								</Button>
							)}
						</div>
					)}
				</div>
			</div>
		</div>
	);
}

// Add CSS animations
const style = document.createElement("style");
style.textContent = `
	@keyframes fade-in {
		from { opacity: 0; transform: translateY(10px); }
		to { opacity: 1; transform: translateY(0); }
	}

	@keyframes slide-down {
		from { opacity: 0; transform: translateY(-10px); }
		to { opacity: 1; transform: translateY(0); }
	}

	.animate-fade-in {
		animation: fade-in 0.5s ease-out;
	}

	.animate-slide-down {
		animation: slide-down 0.3s ease-out;
	}
`;
document.head.appendChild(style);
