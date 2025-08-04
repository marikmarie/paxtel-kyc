import { FilterControls } from "@/components/FilterControls";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable } from "@/components/ui/data-table";
import { Skeleton } from "@/components/ui/skeleton";
import { useAgents } from "@/hooks/useAgents";
import { useDistributors } from "@/hooks/useDistributors";
import { useSubscribers } from "@/hooks/useSubscribers";
import { subscriberColumns } from "@/pages/subscribers/subscribers.columns";
import { FilterState } from "@/types/filter";
import {
	getUniqueAgentNames,
	getUniqueDistributors,
	getUniqueNationalities,
} from "@/utils/filter-utils";
import { Download, Users, Filter, X } from "lucide-react";
import { useState } from "react";
import {
	Pagination,
	PaginationContent,
	PaginationEllipsis,
	PaginationItem,
	PaginationLink,
	PaginationNext,
	PaginationPrevious,
} from "@/components/ui/pagination";
import { useDownloadReport } from "@/hooks/useReportDownload";

const formatDateForApi = (date: Date): string => {
	return date.toISOString();
};

const getStartOfDay = (date: Date): Date => {
	const newDate = new Date(date);
	newDate.setHours(0, 0, 0, 0);
	return newDate;
};

const getEndOfDay = (date: Date): Date => {
	const newDate = new Date(date);
	newDate.setHours(23, 59, 59, 999);
	return newDate;
};

export default function SubscribersList() {
	const [filters, setFilters] = useState<FilterState>({
		date: { fromDate: null, toDate: null },
		agentName: "",
		agentId: "",
		userId: "",
		distributorName: "",
		distributorId: "",
		nationality: "",
		sex: null,
		idType: null,
		status: [],
		// Search parameters
		searchId: undefined,
		searchSurname: "",
		searchGivenName: "",
		searchIdNumber: "",
		searchMsisdn: "",
	});

	const [isFilterExpanded, setIsFilterExpanded] = useState(false);

	const { agents } = useAgents();
	const { distributors } = useDistributors();
	const { downloadFiltered } = useDownloadReport();

	const agentNames = getUniqueAgentNames(agents?.data?.salesAgentsData || []);
	const distributorNames = getUniqueDistributors(distributors?.data || []);

	const nationalities = getUniqueNationalities([]); // Optionally fetch from backend if needed

	const {
		allSubscribers,
		isLoadingSubscribers,
		pageNumber,
		pageSize,
		setPagination,
		totalPages,
		isSearching,
	} = useSubscribers(undefined, undefined, {
		...filters,
		pageNumber: 1,
		pageSize: 10,
		// Pass search parameters
		searchId: filters.searchId,
		searchSurname: filters.searchSurname,
		searchGivenName: filters.searchGivenName,
		searchIdNumber: filters.searchIdNumber,
		searchMsisdn: filters.searchMsisdn,
	});

	const handleStateChange = (key: keyof FilterState, value: any) => {
		setFilters((prev) => ({ ...prev, [key]: value }));
		setPagination(1, pageSize); // Reset to first page on filter change
	};

	const resetFilters = () => {
		setFilters({
			date: { fromDate: null, toDate: null },
			agentName: "",
			agentId: "",
			userId: "",
			distributorName: "",
			distributorId: "",
			nationality: "",
			sex: null,
			idType: null,
			status: [],
			// Reset search parameters
			searchId: undefined,
			searchSurname: "",
			searchGivenName: "",
			searchIdNumber: "",
			searchMsisdn: "",
		});
		setPagination(1, pageSize);
	};

	const handleExport = () => {
		const startDate = filters.date.fromDate ? getStartOfDay(filters.date.fromDate) : null;
		const endDate = filters.date.toDate ? getEndOfDay(filters.date.toDate) : null;

		const exportFilters = {
			startDate: startDate ? formatDateForApi(startDate) : null,
			endDate: endDate ? formatDateForApi(endDate) : null,
			AgentName: filters.agentName || null,
			UserId: filters.agentId || filters.userId,
			Nationality: filters.nationality || null,
			sex: filters.sex,
			idType: filters.idType,
			registrationType: filters.status[0] || "",
		};

		downloadFiltered.mutate(exportFilters);
	};

	const activeFilterCount =
		(filters.date.fromDate ? 1 : 0) +
		(filters.date.toDate ? 1 : 0) +
		(filters.agentName ? 1 : 0) +
		(filters.distributorName ? 1 : 0) +
		(filters.nationality ? 1 : 0) +
		(filters.sex ? 1 : 0) +
		(filters.idType ? 1 : 0) +
		(filters.status.length > 0 ? 1 : 0) +
		(filters.searchId ? 1 : 0) +
		(filters.searchSurname ? 1 : 0) +
		(filters.searchGivenName ? 1 : 0) +
		(filters.searchIdNumber ? 1 : 0) +
		(filters.searchMsisdn ? 1 : 0);

	const goToPage = (page: number) => {
		setPagination(page, pageSize);
	};

	const nextPage = () => {
		if (pageNumber < totalPages) {
			setPagination(pageNumber + 1, pageSize);
		}
	};

	const previousPage = () => {
		if (pageNumber > 1) {
			setPagination(pageNumber - 1, pageSize);
		}
	};

	const generatePaginationItems = () => {
		const items = [];
		const maxVisiblePages = 5;
		if (totalPages <= maxVisiblePages) {
			for (let i = 1; i <= totalPages; i++) {
				items.push(i);
			}
		} else {
			if (pageNumber <= 3) {
				for (let i = 1; i <= 4; i++) {
					items.push(i);
				}
				items.push("ellipsis");
				items.push(totalPages);
			} else if (pageNumber >= totalPages - 2) {
				items.push(1);
				items.push("ellipsis");
				for (let i = totalPages - 3; i <= totalPages; i++) {
					items.push(i);
				}
			} else {
				items.push(1);
				items.push("ellipsis");
				for (let i = pageNumber - 1; i <= pageNumber + 1; i++) {
					items.push(i);
				}
				items.push("ellipsis");
				items.push(totalPages);
			}
		}
		return items;
	};

	return (
		<div className="space-y-8 animate-fade-in">
			{/* Header */}
			<div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 p-6 bg-gradient-to-r from-primary/5 via-white to-secondary/5 rounded-2xl border border-primary/10 shadow-sm">
				<div className="space-y-2">
					<h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
						Subscribers
					</h1>
					<p className="text-gray-600 font-medium">
						{isSearching ? "Search results" : "Manage and track your subscriber base"}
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
						variant="outline"
						className="flex items-center gap-2 px-4 py-2.5 rounded-xl border-gray-200/60 hover:border-secondary/30 hover:bg-secondary/5 transition-all duration-300 hover:scale-105 shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
						onClick={handleExport}
						disabled={downloadFiltered.isPending}
					>
						<Download
							className={`h-4 w-4 text-gray-600 ${
								downloadFiltered.isPending ? "animate-bounce" : ""
							}`}
						/>
						<span className="font-medium">
							{downloadFiltered.isPending ? "Exporting..." : "Export"}
						</span>
					</Button>
				</div>
			</div>

			{/* Statistics Cards */}
			<div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
				{isLoadingSubscribers
					? Array(4)
							.fill(0)
							.map((_, index) => (
								<Card key={index} className="overflow-hidden animate-pulse">
									<Skeleton className="h-32 w-full rounded-2xl" />
								</Card>
							))
					: [
							{
								label: "Registered Today",
								value: isSearching
									? 0
									: allSubscribers?.data && !Array.isArray(allSubscribers.data)
									? allSubscribers.data.totalDaily || 0
									: 0,
								icon: <Users className="h-5 w-5 text-primary" />,
								gradient: "from-primary/10 to-secondary/10",
								iconBg: "from-primary/20 to-secondary/20",
								textColor: "text-primary",
							},
							{
								label: "Registered This Week",
								value: isSearching
									? 0
									: allSubscribers?.data && !Array.isArray(allSubscribers.data)
									? allSubscribers.data.totalWeekly || 0
									: 0,
								icon: <Users className="h-5 w-5 text-secondary" />,
								gradient: "from-secondary/10 to-secondary/5",
								iconBg: "from-secondary/20 to-secondary/10",
								textColor: "text-secondary",
							},
							{
								label: "Registered This Month",
								value: isSearching
									? 0
									: allSubscribers?.data && !Array.isArray(allSubscribers.data)
									? allSubscribers.data.totalMonthly || 0
									: 0,
								icon: <Users className="h-5 w-5 text-primary/80" />,
								gradient: "from-primary/5 to-primary/10",
								iconBg: "from-primary/15 to-primary/25",
								textColor: "text-primary/80",
							},
							{
								label: isSearching ? "Search Results" : "Total",
								value: isSearching
									? Array.isArray(allSubscribers?.data)
										? allSubscribers.data.length
										: 0
									: allSubscribers?.data && !Array.isArray(allSubscribers.data)
									? allSubscribers.data.totalSubscribers || 0
									: 0,
								icon: <Users className="h-5 w-5 text-gray-600" />,
								gradient: "from-gray-50 to-slate-50",
								iconBg: "from-gray-100 to-slate-100",
								textColor: "text-gray-700",
							},
					  ].map((stat, index) => (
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
						<div className="flex flex-col md:flex-row items-start justify-between gap-4">
							<FilterControls
								state={filters}
								onChange={handleStateChange}
								agentNames={agentNames}
								distributorNames={distributorNames}
								nationalities={nationalities}
								onReset={resetFilters}
							/>
						</div>
					</div>
				)}

				<DataTable
					data={
						isSearching
							? Array.isArray(allSubscribers?.data)
								? allSubscribers.data
								: [] // Search results are directly in data array
							: allSubscribers?.data && !Array.isArray(allSubscribers.data)
							? allSubscribers.data.subscriberDataDto || []
							: [] // Regular results are in subscriberDataDto
					}
					columns={subscriberColumns}
					isLoading={isLoadingSubscribers}
				/>

				{!isSearching && (
					<div className="pb-6 pt-2 border-t border-gray-100/50 bg-gradient-to-r from-gray-50/30 to-white">
						<div className="flex items-center justify-center">
							<Pagination>
								<PaginationContent className="gap-1">
									<PaginationItem>
										<PaginationPrevious
											onClick={previousPage}
											className={`rounded-xl transition-all duration-300 hover:scale-105 ${
												pageNumber === 1
													? "pointer-events-none opacity-50"
													: "cursor-pointer hover:bg-primary/5 hover:border-primary/20"
											}`}
										/>
									</PaginationItem>
									{generatePaginationItems().map((item, index) => (
										<PaginationItem key={index}>
											{item === "ellipsis" ? (
												<PaginationEllipsis className="text-gray-400" />
											) : (
												<PaginationLink
													onClick={() => goToPage(item as number)}
													isActive={pageNumber === item}
													className={`cursor-pointer rounded-xl transition-all duration-300 hover:scale-105 ${
														pageNumber === item
															? "bg-gradient-to-r from-primary to-primary/90 text-white shadow-md hover:shadow-lg"
															: "hover:bg-primary/5 hover:border-primary/20"
													}`}
												>
													{item}
												</PaginationLink>
											)}
										</PaginationItem>
									))}
									<PaginationItem>
										<PaginationNext
											onClick={nextPage}
											className={`rounded-xl transition-all duration-300 hover:scale-105 ${
												pageNumber === totalPages
													? "pointer-events-none opacity-50"
													: "cursor-pointer hover:bg-primary/5 hover:border-primary/20"
											}`}
										/>
									</PaginationItem>
								</PaginationContent>
							</Pagination>
						</div>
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
