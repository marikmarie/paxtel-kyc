import { useState } from "react";
import { Link } from "react-router-dom";
import { PlusCircle, Search, Users } from "lucide-react";
import { useDistributors } from "@/hooks/useDistributors";
import { DataTable } from "@/components/ui/data-table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { columns } from "./distributors.columns";
import { Distributor } from "@/hooks/useDistributors";

export default function DistributorsList() {
	const { distributors, isLoadingDistributors } = useDistributors();
	const [searchQuery, setSearchQuery] = useState("");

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

	const statCards = [
		{
			label: "Total Distributors",
			value: distributors?.data?.length || 0,
			icon: <Users className="h-4 w-4 text-blue-500" />,
		},
	];

	return (
		<div className="space-y-6 p-6">
			{/* Header Section */}
			<div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
				<div>
					<h1 className="text-2xl font-bold">Distributors</h1>
					<p className="text-sm text-gray-500">
						Manage and track your distributor network
					</p>
				</div>

				<Button asChild>
					<Link to="/distributors/new">
						<PlusCircle className="h-4 w-4 mr-2" />
						New Distributor
					</Link>
				</Button>
			</div>

			{/* Statistics Cards */}
			<div className="grid grid-cols-1 lg:grid-cols-1 gap-4">
				{isLoadingDistributors ? (
					<Skeleton className="h-24 w-full" />
				) : (
					statCards.map((stat, index) => (
						<Card key={index} className="overflow-hidden border-gray-200">
							<CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0 bg-gray-50 border-b">
								<CardTitle className="text-sm font-medium text-gray-500">
									{stat.label}
								</CardTitle>
								{stat.icon}
							</CardHeader>
							<CardContent className="pt-4">
								<div className="text-2xl font-bold">{stat.value}</div>
							</CardContent>
						</Card>
					))
				)}
			</div>

			{/* Search and Filters */}
			<div className="bg-white p-4 rounded-lg border shadow-sm">
				<div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-4 gap-4">
					<div className="relative w-full md:w-64">
						<Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
						<Input
							placeholder="Search distributors..."
							value={searchQuery}
							onChange={(e) => setSearchQuery(e.target.value)}
							className="pl-8"
						/>
					</div>
				</div>

				{/* Data Table */}
				{filteredDistributors && filteredDistributors.length > 0 ? (
					<DataTable
						data={filteredDistributors}
						columns={columns}
						isLoading={isLoadingDistributors}
					/>
				) : (
					<div className="text-center py-12 bg-gray-50 rounded-lg border border-dashed">
						<Users className="h-12 w-12 mx-auto text-gray-300" />
						<h3 className="mt-4 text-lg font-medium text-gray-900">
							No distributors found
						</h3>
						<p className="mt-2 text-sm text-gray-500">
							{searchQuery
								? "Try adjusting your search criteria"
								: "Start by adding a new distributor"}
						</p>
						{!searchQuery && (
							<Button asChild className="mt-4">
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
	);
}
