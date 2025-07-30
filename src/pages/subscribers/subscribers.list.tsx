import { FilterControls } from "@/components/FilterControls";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable } from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useAgents } from "@/hooks/useAgents";
import { useDownloadReport } from "@/hooks/useReportDownload";
import { useSubscribers } from "@/hooks/useSubscribers";
import { subscriberColumns } from "@/pages/subscribers/subscribers.columns";
import { FilterState } from "@/types/filter";
import { getUniqueAgentNames, getUniqueNationalities } from "@/utils/filter-utils";
import { Download, Search, Users, X } from "lucide-react";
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

const initialState: FilterState = {
	date: { fromDate: null, toDate: null },
	agentName: "",
	agentId: "",
	userId: "",
	nationality: "",
	sex: null,
	idType: null,
	status: [],
};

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
	const {
		allSubscribers,
		isLoadingSubscribers,
		pageNumber,
		pageSize,
		setPagination,
		totalPages,
	} = useSubscribers();
	const [searchQuery, setSearchQuery] = useState("");
	const [filters, setFilters] = useState<FilterState>(initialState);
	const [isFilterExpanded, setIsFilterExpanded] = useState(false);
	const { agents } = useAgents();
	const { downloadFiltered } = useDownloadReport();

	const agentNames = getUniqueAgentNames(agents?.data?.salesAgentsData || []);
	const nationalities = getUniqueNationalities(allSubscribers?.data?.subscriberDataDto || []);

	const handleStateChange = (key: keyof FilterState, value: any) => {
		setFilters((prev) => ({ ...prev, [key]: value }));
	};

	const resetFilters = () => {
		setFilters(initialState);
		setSearchQuery("");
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

	const filteredSubscribers = allSubscribers?.data?.subscriberDataDto || [];

	const activeFilterCount =
		(filters.date.fromDate ? 1 : 0) +
		(filters.date.toDate ? 1 : 0) +
		(filters.agentName ? 1 : 0) +
		(filters.nationality ? 1 : 0) +
		(filters.sex ? 1 : 0) +
		(filters.idType ? 1 : 0) +
		(filters.status.length > 0 ? 1 : 0);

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
		<div className="space-y-6">
			<div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
				<div>
					<h1 className="text-2xl font-bold text-gray-900">Subscribers</h1>
					<p className="text-sm text-gray-500">Manage and track your subscriber base</p>
				</div>

				<div className="flex gap-2">
					<Button
						variant="outline"
						className="flex items-center gap-2"
						onClick={() => setIsFilterExpanded(!isFilterExpanded)}
					>
						{activeFilterCount > 0 && (
							<Badge className="text-white mr-1">{activeFilterCount}</Badge>
						)}
						<span>{isFilterExpanded ? "Hide Filters" : "Show Filters"}</span>
					</Button>

					<Button
						variant="outline"
						className="flex items-center gap-2"
						onClick={handleExport}
						disabled={downloadFiltered.isPending}
					>
						<Download className="h-4 w-4" />
						<span>Export</span>
					</Button>
				</div>
			</div>

			<div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
				{isLoadingSubscribers
					? Array(4)
							.fill(0)
							.map((_, index) => <Skeleton key={index} className="h-24 w-full" />)
					: [
							{
								label: "Registered Today",
								value: allSubscribers?.data.totalDaily || 0,
								icon: <Users className="h-4 w-4 text-blue-500" />,
							},
							{
								label: "Registered This Week",
								value: allSubscribers?.data.totalWeekly || 0,
								icon: <Users className="h-4 w-4 text-green-500" />,
							},
							{
								label: "Registered This Month",
								value: allSubscribers?.data.totalMonthly || 0,
								icon: <Users className="h-4 w-4 text-purple-500" />,
							},
							{
								label: "Total",
								value: allSubscribers?.data.totalSubscribers || 0,
								icon: <Users className="h-4 w-4 text-gray-500" />,
							},
					  ].map((stat, index) => (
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

			<div className="bg-white rounded-lg">
				<div className="flex flex-col md:flex-row items-start justify-between mb-4 gap-4">
					<div className="relative w-full md:w-64">
						<Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
						<Input
							placeholder="Search subscribers..."
							value={searchQuery}
							onChange={(e) => setSearchQuery(e.target.value)}
							className="pl-8"
						/>
					</div>
					{activeFilterCount > 0 && (
						<Button
							variant="ghost"
							size="sm"
							onClick={resetFilters}
							className="flex items-center text-sm text-gray-500 hover:text-gray-700"
						>
							<X className="h-3 w-3 mr-1" />
							Clear all filters
						</Button>
					)}
				</div>

				{isFilterExpanded && (
					<div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
						<FilterControls
							state={filters}
							onChange={handleStateChange}
							agentNames={agentNames}
							nationalities={nationalities}
							onReset={resetFilters}
						/>
					</div>
				)}

				{filteredSubscribers && (
					<div className="inline-block px-3 py-1 mb-4 text-sm font-medium bg-gray-500 text-white rounded-full">
						{filteredSubscribers.length} subscriber
						{filteredSubscribers.length === 1 ? "" : "s"} match your filters
					</div>
				)}

				<DataTable
					data={filteredSubscribers}
					columns={subscriberColumns}
					isLoading={isLoadingSubscribers}
				/>
				<div className="flex items-center justify-between mt-6">
					<Pagination>
						<PaginationContent>
							<PaginationItem>
								<PaginationPrevious
									onClick={previousPage}
									className={
										pageNumber === 1
											? "pointer-events-none opacity-50"
											: "cursor-pointer"
									}
								/>
							</PaginationItem>
							{generatePaginationItems().map((item, index) => (
								<PaginationItem key={index}>
									{item === "ellipsis" ? (
										<PaginationEllipsis />
									) : (
										<PaginationLink
											onClick={() => goToPage(item as number)}
											isActive={pageNumber === item}
											className="cursor-pointer"
										>
											{item}
										</PaginationLink>
									)}
								</PaginationItem>
							))}
							<PaginationItem>
								<PaginationNext
									onClick={nextPage}
									className={
										pageNumber === totalPages
											? "pointer-events-none opacity-50"
											: "cursor-pointer"
									}
								/>
							</PaginationItem>
						</PaginationContent>
					</Pagination>
				</div>
			</div>
		</div>
	);
}
