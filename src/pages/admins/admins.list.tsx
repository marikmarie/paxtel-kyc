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
import { columns as baseColumns } from "@/pages/admins/admins.columns";
import { PlusCircle, Search, Users } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function AdminsList() {
	const { admins, isLoadingAllAdmins, activateAdmin, deactivateAdmin } = useAdmins();
	const [searchQuery, setSearchQuery] = useState("");
	const [statusFilter, setStatusFilter] = useState("all");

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

	// Inject actions into columns
	const columns = baseColumns.map((col) => {
		if (col.accessorKey === "actions") {
			return {
				...col,
				cell: ({ row }: any) => {
					const admin = row.original;
					return (
						<div>
							{admin.status.toLowerCase() === "active" ? (
								<Button
									variant="outline"
									className="bg-red-500 text-white hover:bg-red-600 px-4"
									onClick={() => deactivateAdmin(admin.id)}
								>
									Deactivate
								</Button>
							) : (
								<Button
									variant="outline"
									className="bg-green-500 text-white hover:bg-green-600 px-4"
									onClick={() => activateAdmin(admin.id)}
								>
									Activate
								</Button>
							)}
						</div>
					);
				},
			};
		}
		return col;
	});

	const statCards = [
		{
			label: "Total Admins",
			value: admins?.data?.length || 0,
			icon: <Users className="h-4 w-4 text-blue-500" />,
		},
		{
			label: "Active Admins",
			value: statusCounts.active,
			icon: <Users className="h-4 w-4 text-green-500" />,
		},
		{
			label: "Inactive Admins",
			value: statusCounts.inactive,
			icon: <Users className="h-4 w-4 text-red-500" />,
		},
	];

	return (
		<div className="space-y-6">
			{/* Header Section */}
			<div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
				<div>
					<h1 className="text-2xl font-bold">Administrators</h1>
					<p className="text-sm text-gray-500">Manage system administrators</p>
				</div>

				<Button asChild>
					<Link to="/admins/new">
						<PlusCircle className="h-4 w-4 mr-2" />
						New Admin
					</Link>
				</Button>
			</div>

			{/* Statistics Cards */}
			<div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
				{isLoadingAllAdmins
					? Array(3)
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
								placeholder="Search admins..."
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
							{admins?.data?.length || 0}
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
					<Badge variant="outline" className="bg-red-50 border-red-200 text-red-700">
						Inactive{" "}
						<span className="ml-1 px-1.5 py-0.5 rounded-full bg-red-100 text-red-800 text-xs font-medium">
							{statusCounts.inactive}
						</span>
					</Badge>
				</div>

				{/* Data Table */}
				{filteredAdmins && filteredAdmins.length > 0 ? (
					<DataTable
						data={filteredAdmins}
						columns={columns}
						isLoading={isLoadingAllAdmins}
					/>
				) : (
					<div className="text-center py-12 bg-gray-50 rounded-lg border border-dashed">
						<Users className="h-12 w-12 mx-auto text-gray-300" />
						<h3 className="mt-4 text-lg font-medium text-gray-900">No admins found</h3>
						<p className="mt-2 text-sm text-gray-500">
							{searchQuery
								? "Try adjusting your search or filter criteria"
								: "Start by adding a new admin"}
						</p>
						{!searchQuery && (
							<Button asChild className="mt-4">
								<Link to="/admins/new">
									<PlusCircle className="h-4 w-4 mr-2" />
									Add New Admin
								</Link>
							</Button>
						)}
					</div>
				)}
			</div>
		</div>
	);
}
