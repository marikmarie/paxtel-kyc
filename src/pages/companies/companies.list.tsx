import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable } from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useCompanies } from "@/hooks/useCompanies";
import { companyColumns } from "@/pages/companies/companies.columns";
import { Building2, Download, Filter, Loader2, PlusCircle, Search, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function CompanyList() {
	const { companies, isLoadingCompanies, isExportingAllCompanyNumbers, exportAllCompanyNumbers } =
		useCompanies();
	const [searchQuery, setSearchQuery] = useState("");
	const [isFilterExpanded, setIsFilterExpanded] = useState(false);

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

		return matchesSearch;
	});

	const activeFilterCount = searchQuery ? 1 : 0;

	const statCards = [
		{
			label: "Registered Today",
			value:
				companies?.data?.filter((company: any) => {
					const today = new Date().toDateString();
					const regDate = new Date(company.dateOfRegistration).toDateString();
					return regDate === today;
				}).length || 0,
			icon: <Building2 className="h-5 w-5 text-primary" />,
			gradient: "from-primary/10 to-secondary/10",
			iconBg: "from-primary/20 to-secondary/20",
			textColor: "text-primary",
		},
		{
			label: "Registered This Week",
			value:
				companies?.data?.filter((company: any) => {
					const weekAgo = new Date();
					weekAgo.setDate(weekAgo.getDate() - 7);
					const regDate = new Date(company.dateOfRegistration);
					return regDate >= weekAgo;
				}).length || 0,
			icon: <Building2 className="h-5 w-5 text-secondary" />,
			gradient: "from-secondary/10 to-secondary/5",
			iconBg: "from-secondary/20 to-secondary/10",
			textColor: "text-secondary",
		},
		{
			label: "Registered This Month",
			value:
				companies?.data?.filter((company: any) => {
					const monthAgo = new Date();
					monthAgo.setMonth(monthAgo.getMonth() - 1);
					const regDate = new Date(company.dateOfRegistration);
					return regDate >= monthAgo;
				}).length || 0,
			icon: <Building2 className="h-5 w-5 text-primary/80" />,
			gradient: "from-primary/5 to-primary/10",
			iconBg: "from-primary/15 to-primary/25",
			textColor: "text-primary/80",
		},
		{
			label: "Total",
			value: companies?.data?.length || 0,
			icon: <Building2 className="h-5 w-5 text-gray-600" />,
			gradient: "from-gray-50 to-slate-50",
			iconBg: "from-gray-100 to-slate-100",
			textColor: "text-gray-700",
		},
	];

	return (
		<div className="space-y-8 animate-fade-in">
			<div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 p-6 bg-gradient-to-r from-primary/5 via-white to-secondary/5 rounded-2xl border border-primary/10 shadow-sm">
				<div className="space-y-2">
					<h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
						Companies
					</h1>
					<p className="text-gray-600 font-medium">
						Manage and track your network of companies efficiently
					</p>
				</div>

				<div className="flex gap-3">
					<Button
						variant="outline"
						className="flex items-center gap-2 px-4 py-2.5 rounded-xl border-gray-200/60 hover:border-primary/30 hover:bg-primary/5 transition-all duration-300  shadow-sm hover:shadow-md"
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

					{!isExportingAllCompanyNumbers ? (
						<Button
							variant="outline"
							className="flex items-center gap-2 px-4 py-2.5 rounded-xl border-gray-200/60 hover:border-primary/30 hover:bg-primary/5 transition-all duration-300  shadow-sm hover:shadow-md"
							onClick={() => {
								exportAllCompanyNumbers();
							}}
						>
							<Download className="h-4 w-4 text-gray-600" />
							<span className="font-medium">Download</span>
						</Button>
					) : (
						<Button
							variant="outline"
							className="flex items-center gap-2 px-4 py-2.5 rounded-xl border-gray-200/60 hover:border-primary/30 hover:bg-primary/5 transition-all duration-300  shadow-sm hover:shadow-md"
							disabled={isExportingAllCompanyNumbers}
						>
							<Loader2 className="h-4 w-4 text-gray-600 animate-spin" />
							<span className="font-medium">Downloading...</span>
						</Button>
					)}

					<Button
						asChild
						className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary/80 text-white transition-all duration-300  shadow-sm hover:shadow-md"
					>
						<Link to="/companies/new">
							<PlusCircle className="h-4 w-4" />
							Add New Company
						</Link>
					</Button>
				</div>
			</div>

			<div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
				{isLoadingCompanies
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
								className="overflow-hidden border-gray-200/60 hover:border-gray-300/60 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-500  group"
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
										className={`text-3xl font-bold ${stat.textColor} group- transition-transform duration-300`}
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
										placeholder="Search companies..."
										value={searchQuery}
										onChange={(e) => setSearchQuery(e.target.value)}
										className="pl-10 rounded-xl border-gray-200/60 focus:border-primary/30 focus:ring-primary/20"
									/>
								</div>

								<Button
									variant="outline"
									onClick={() => {
										setSearchQuery("");
									}}
									className="rounded-xl border-gray-200/60 hover:border-primary/30 hover:bg-primary/5 transition-all duration-300"
								>
									Clear Filters
								</Button>
							</div>
						</div>
					</div>
				)}

				{isLoadingCompanies ? (
					<div className="text-center py-12 bg-gray-50 rounded-lg border border-dashed">
						<Building2 className="h-12 w-12 mx-auto text-gray-300" />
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
						<Building2 className="h-12 w-12 mx-auto text-gray-300" />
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
		</div>
	);
}
