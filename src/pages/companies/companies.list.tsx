import { useState } from "react";
import { Link } from "react-router-dom";
import { PlusCircle, Search, Users } from "lucide-react";
import { DataTable } from "@/components/ui/data-table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { useCompanies } from "@/hooks/useCompanies";
import { companyColumns } from "@/pages/companies/companies.columns";

export default function CompanyList() {
	const { companies, isLoadingCompanies } = useCompanies();
	const [searchQuery, setSearchQuery] = useState("");
	const [statusFilter, setStatusFilter] = useState("all");
	const [view, setView] = useState("all");

	console.log(companies);

	const filteredCompanys = companies?.data?.filter((company: any) => {
		const searchContent = [
			company.companyName,
			company.emailAddress,
			company.countryOfIncorporation,
			company.emailAddress,
			company.id,
			company.files,
			company.physicalAddress,
		]
			.filter(Boolean)
			.join(" ")
			.toLowerCase();

		const matchesSearch = searchContent.includes(searchQuery.toLowerCase());

		let matchesView = true;
		if (view === "recent") {
			// Logic for recent companys - this is a placeholder, replace with actual logic
			const createdDate = new Date(company.createdAt);
			const oneWeekAgo = new Date();
			oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
			matchesView = createdDate >= oneWeekAgo;
		}

		return matchesSearch && matchesView;
	});

	return (
		<div className="space-y-6 p-6">
			<div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
				<div>
					<h1 className="text-2xl font-bold text-gray-900">Companies</h1>
					<p className="text-sm text-gray-500">
						Manage and track your network of companies efficiently
					</p>
				</div>

				<Button asChild>
					<Link to="/companies/new" className="flex items-center gap-2 px-4 py-2">
						<PlusCircle className="h-5 w-5" />
						<span>Add New Company</span>
					</Link>
				</Button>
			</div>

			<div className="bg-white rounded-lg">
				<div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-4 gap-4">
					<div className="flex flex-col md:flex-row gap-2 w-full md:w-auto">
						<div className="relative w-full md:w-64">
							<Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
							<Input
								placeholder="Search companies..."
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

				{isLoadingCompanies ? (
					<div className="text-center py-12 bg-gray-50 rounded-lg border border-dashed">
						<Users className="h-12 w-12 mx-auto text-gray-300" />
						<h3 className="mt-4 text-lg font-medium text-gray-900">
							Loading companies...
						</h3>
					</div>
				) : filteredCompanys && filteredCompanys.length > 0 ? (
					<DataTable
						data={filteredCompanys}
						columns={companyColumns}
						isLoading={isLoadingCompanies}
					/>
				) : (
					<div className="text-center py-12 bg-gray-50 rounded-lg border border-dashed">
						<Users className="h-12 w-12 mx-auto text-gray-300" />
						<h3 className="mt-4 text-lg font-medium text-gray-900">
							No companies found
						</h3>
						<p className="mt-2 text-sm text-gray-500">
							{searchQuery
								? "Try adjusting your search or filter criteria."
								: "Start by adding a new company."}
						</p>
						{!searchQuery && (
							<Button asChild className="mt-4">
								<Link
									to="/companies/new"
									className="flex items-center gap-2 px-4 py-2"
								>
									<PlusCircle className="h-5 w-5" />
									<span>Add New Company</span>
								</Link>
							</Button>
						)}
					</div>
				)}
			</div>
		</div>
	);
}
