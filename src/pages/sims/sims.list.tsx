import { MsisdnSearchFilter } from "@/components/MsisdnSearchFilter";
import { SimSearchFilter } from "@/components/SimSearchFilter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable } from "@/components/ui/data-table";
import {
	Pagination,
	PaginationContent,
	PaginationEllipsis,
	PaginationItem,
	PaginationLink,
	PaginationNext,
	PaginationPrevious,
} from "@/components/ui/pagination";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useMsisdnReport, useSimInformation } from "@/hooks/useSims";
import { msisdnReportColumns } from "@/pages/companies/company-msisdn.columns";
import { simColumns } from "@/pages/sims/sims.columns";
import { MsisdnFilterState, SimFilterState } from "@/types/filter";
import { CheckCircle, Filter, Smartphone, X, Search } from "lucide-react";
import { useState } from "react";

export default function SimsList() {
	const [tab, setTab] = useState("sims");
	const [isSimFilterExpanded, setIsSimFilterExpanded] = useState(false);
	const [isMsisdnFilterExpanded, setIsMsisdnFilterExpanded] = useState(false);

	// SIM search state
	const [simFilters, setSimFilters] = useState<SimFilterState>({
		searchId: undefined,
		searchIccid: "",
		searchImsi: "",
		searchMsisdn: "",
	});

	// MSISDN search state
	const [msisdnFilters, setMsisdnFilters] = useState<MsisdnFilterState>({
		searchId: undefined,
		searchMsisdn: "",
	});

	const {
		sims,
		isLoadingAllSims,
		pageNumber,
		goToPage,
		nextPage,
		previousPage,
		totalPages,
		totalCount,
		isSearching: isSimSearching,
	} = useSimInformation(undefined, 1, 10, {
		searchId: simFilters.searchId,
		searchIccid: simFilters.searchIccid,
		searchImsi: simFilters.searchImsi,
		searchMsisdn: simFilters.searchMsisdn,
	});

	const {
		msisdnReport,
		isLoadingMsisdnReport,
		pageNumber: msisdnPageNumber,
		pageSize: msisdnPageSize,
		isSearching: isMsisdnSearching,
	} = useMsisdnReport(1, 10, {
		searchId: msisdnFilters.searchId,
		searchMsisdn: msisdnFilters.searchMsisdn,
	});

	// Handle SIM filter changes
	const handleSimFilterChange = (key: keyof SimFilterState, value: any) => {
		setSimFilters((prev) => ({ ...prev, [key]: value }));
	};

	const resetSimFilters = () => {
		setSimFilters({
			searchId: undefined,
			searchIccid: "",
			searchImsi: "",
			searchMsisdn: "",
		});
	};

	// Handle MSISDN filter changes
	const handleMsisdnFilterChange = (key: keyof MsisdnFilterState, value: any) => {
		setMsisdnFilters((prev) => ({ ...prev, [key]: value }));
	};

	const resetMsisdnFilters = () => {
		setMsisdnFilters({
			searchId: undefined,
			searchMsisdn: "",
		});
	};

	// Get the correct data based on search state
	const getSimData = () => {
		if (isSimSearching) {
			return sims?.data || { sims: [], assignedIccids: 0, totalSimCards: 0 };
		}
		return sims?.data || { sims: [], assignedIccids: 0, totalSimCards: 0 };
	};

	const getMsisdnData = () => {
		if (isMsisdnSearching) {
			return msisdnReport?.data || [];
		}
		return (
			msisdnReport?.data || {
				totalNumbers: [],
				subscriberNumbers: 0,
				companyNumbers: 0,
				tenantNumbers: 0,
				totalCount: 0,
			}
		);
	};

	const getMsisdnDataForTable = () => {
		const data = getMsisdnData();
		if (Array.isArray(data)) {
			return data;
		}
		return data.totalNumbers || [];
	};

	const getSimStats = () => {
		if (isSimSearching) {
			const data = getSimData();
			return {
				totalSimCards: data.totalSimCards || 0,
				assignedIccids: data.assignedIccids || 0,
			};
		}
		return {
			totalSimCards: sims?.data?.totalSimCards || 0,
			assignedIccids: sims?.data?.assignedIccids || 0,
		};
	};

	const getMsisdnStats = () => {
		if (isMsisdnSearching) {
			const data = getMsisdnData();
			return {
				totalNumbers: Array.isArray(data) ? data.length : 0,
				subscriberNumbers: Array.isArray(data) ? 0 : (data as any).subscriberNumbers || 0,
				companyNumbers: Array.isArray(data) ? 0 : (data as any).companyNumbers || 0,
				tenantNumbers: Array.isArray(data) ? 0 : (data as any).tenantNumbers || 0,
			};
		}
		const data = msisdnReport?.data;
		if (Array.isArray(data)) {
			return {
				totalNumbers: data.length,
				subscriberNumbers: 0,
				companyNumbers: 0,
				tenantNumbers: 0,
			};
		}
		return {
			totalNumbers: data?.totalCount || 0,
			subscriberNumbers: data?.subscriberNumbers || 0,
			companyNumbers: data?.companyNumbers || 0,
			tenantNumbers: data?.tenantNumbers || 0,
		};
	};

	const simStats = getSimStats();
	const msisdnStats = getMsisdnStats();

	// Calculate active filter count
	const activeSimFilterCount = Object.values(simFilters).filter(
		(value) => value !== undefined && value !== ""
	).length;
	const activeMsisdnFilterCount = Object.values(msisdnFilters).filter(
		(value) => value !== undefined && value !== ""
	).length;

	// Statistics cards configuration
	const statCards = [
		{
			title: isSimSearching ? "Search Results" : "Total SIM Cards",
			value: simStats.totalSimCards,
			description: "Active SIM cards",
			gradient: "from-blue-500/10 to-blue-600/10",
			iconBg: "from-blue-100 to-blue-200",
			textColor: "text-blue-600",
			icon: Smartphone,
			isLoading: isLoadingAllSims,
		},
		{
			title: isSimSearching ? "Search Results" : "Assigned ICCIDs",
			value: simStats.assignedIccids,
			description: "ICCIDs in use",
			gradient: "from-green-500/10 to-green-600/10",
			iconBg: "from-green-100 to-green-200",
			textColor: "text-green-600",
			icon: CheckCircle,
			isLoading: isLoadingAllSims,
		},
		{
			title: isMsisdnSearching ? "Search Results" : "Total Numbers",
			value: msisdnStats.totalNumbers,
			description: "MSISDN numbers",
			gradient: "from-purple-500/10 to-purple-600/10",
			iconBg: "from-purple-100 to-purple-200",
			textColor: "text-purple-600",
			icon: Smartphone,
			isLoading: isLoadingMsisdnReport,
		},
		{
			title: isMsisdnSearching ? "Search Results" : "Subscriber Numbers",
			value: msisdnStats.subscriberNumbers,
			description: "Active subscribers",
			gradient: "from-emerald-500/10 to-emerald-600/10",
			iconBg: "from-emerald-100 to-emerald-200",
			textColor: "text-emerald-600",
			icon: CheckCircle,
			isLoading: isLoadingMsisdnReport,
		},
		{
			title: isMsisdnSearching ? "Search Results" : "Company Numbers",
			value: msisdnStats.companyNumbers,
			description: "Company assigned",
			gradient: "from-indigo-500/10 to-indigo-600/10",
			iconBg: "from-indigo-100 to-indigo-200",
			textColor: "text-indigo-600",
			icon: CheckCircle,
			isLoading: isLoadingMsisdnReport,
		},
		{
			title: isMsisdnSearching ? "Search Results" : "Tenant Numbers",
			value: msisdnStats.tenantNumbers,
			description: "Tenant assigned",
			gradient: "from-orange-500/10 to-orange-600/10",
			iconBg: "from-orange-100 to-orange-200",
			textColor: "text-orange-600",
			icon: CheckCircle,
			isLoading: isLoadingMsisdnReport,
		},
	];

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
			{/* Header Section */}
			<header className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-6 p-6 bg-gradient-to-r from-primary/5 via-white to-secondary/5 rounded-2xl border border-primary/10 shadow-sm">
				<div className="space-y-2">
					<div className="flex items-center gap-3">
						<div className="p-2 rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10">
							<Smartphone className="h-6 w-6 text-primary" />
						</div>
						<h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
							SIM Cards
						</h1>
					</div>
					<p className="text-sm font-medium text-gray-600">
						{isSimSearching || isMsisdnSearching
							? "Search results"
							: "Manage and track your SIM cards and MSISDN numbers"}
					</p>
				</div>
			</header>

			{/* Statistics Cards */}
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
				{statCards.map((card, index) => (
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
							{card.isLoading ? (
								<Skeleton className="h-8 w-16" />
							) : (
								<div className="space-y-1">
									<p
										className={`text-2xl font-bold ${card.textColor} group-hover:scale-105 transition-transform duration-300`}
									>
										{card.value}
									</p>
									<p className="text-xs text-gray-500">{card.description}</p>
								</div>
							)}
						</CardContent>
					</Card>
				))}
			</div>

			<Tabs value={tab} onValueChange={setTab} className="space-y-6">
				<TabsList className="bg-gray-100/50 p-1 rounded-xl">
					<TabsTrigger
						value="sims"
						className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm"
					>
						<Smartphone className="h-4 w-4 mr-2" />
						SIMs
					</TabsTrigger>
					<TabsTrigger
						value="msisdn"
						className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm"
					>
						<Search className="h-4 w-4 mr-2" />
						MSISDN Report
					</TabsTrigger>
				</TabsList>

				<TabsContent value="sims" className="space-y-6">
					{/* Filter Controls */}
					<div className="bg-white rounded-2xl border border-gray-200/60 shadow-sm">
						<div className="flex flex-col md:flex-row items-start md:items-center justify-between p-6 border-b border-gray-100">
							<div className="flex items-center gap-4">
								<Button
									variant="outline"
									onClick={() => setIsSimFilterExpanded(!isSimFilterExpanded)}
									className="rounded-xl border-gray-200/60 hover:border-primary/30 hover:bg-primary/5 transition-all duration-300"
								>
									<Filter className="h-4 w-4 mr-2" />
									{isSimFilterExpanded ? "Hide Filters" : "Show Filters"}
									{activeSimFilterCount > 0 && (
										<span className="ml-2 px-2 py-0.5 text-xs bg-primary text-white rounded-full">
											{activeSimFilterCount}
										</span>
									)}
								</Button>
								{activeSimFilterCount > 0 && (
									<Button
										variant="ghost"
										onClick={resetSimFilters}
										className="text-gray-500 hover:text-gray-700 rounded-xl"
									>
										<X className="h-4 w-4 mr-2" />
										Clear Filters
									</Button>
								)}
							</div>
							<div className="text-sm text-gray-600 mt-4 md:mt-0">
								{isSimSearching ? (
									<span>Showing {getSimData().sims.length} search results</span>
								) : (
									<span>
										Showing {(pageNumber - 1) * 10 + 1} to{" "}
										{Math.min(pageNumber * 10, totalCount)} of {totalCount} SIMs
									</span>
								)}
							</div>
						</div>

						{isSimFilterExpanded && (
							<div className="p-6 border-b border-gray-100 bg-gray-50/50">
								<SimSearchFilter
									state={simFilters}
									onChange={handleSimFilterChange}
									onReset={resetSimFilters}
								/>
							</div>
						)}

						{/* Data Table */}
						<div className="p-6">
							{isLoadingAllSims ? (
								<div className="space-y-4">
									<Skeleton className="h-12 w-full" />
									<Skeleton className="h-12 w-full" />
									<Skeleton className="h-12 w-full" />
									<Skeleton className="h-12 w-full" />
									<Skeleton className="h-12 w-full" />
								</div>
							) : getSimData().sims && getSimData().sims.length > 0 ? (
								<DataTable
									data={getSimData().sims}
									columns={simColumns}
									isLoading={isLoadingAllSims}
								/>
							) : (
								<div className="text-center py-16">
									<Smartphone className="w-16 h-16 mx-auto text-gray-300 mb-4" />
									<h3 className="text-xl font-semibold text-gray-900 mb-2">
										No SIM cards found
									</h3>
									<p className="text-gray-600 max-w-md mx-auto">
										{isSimSearching
											? "No SIM cards match your search criteria. Try adjusting your filters."
											: "No SIM cards have been added yet. Get started by adding your first SIM card."}
									</p>
								</div>
							)}
						</div>
					</div>

					{/* Pagination */}
					{totalPages > 1 && (
						<Pagination className="flex justify-center">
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
												className={
													pageNumber === item
														? "bg-primary text-white"
														: "cursor-pointer"
												}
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
					)}
				</TabsContent>

				<TabsContent value="msisdn" className="space-y-6">
					{/* Filter Controls */}
					<div className="bg-white rounded-2xl border border-gray-200/60 shadow-sm">
						<div className="flex flex-col md:flex-row items-start md:items-center justify-between p-6 border-b border-gray-100">
							<div className="flex items-center gap-4">
								<Button
									variant="outline"
									onClick={() =>
										setIsMsisdnFilterExpanded(!isMsisdnFilterExpanded)
									}
									className="rounded-xl border-gray-200/60 hover:border-primary/30 hover:bg-primary/5 transition-all duration-300"
								>
									<Filter className="h-4 w-4 mr-2" />
									{isMsisdnFilterExpanded ? "Hide Filters" : "Show Filters"}
									{activeMsisdnFilterCount > 0 && (
										<span className="ml-2 px-2 py-0.5 text-xs bg-primary text-white rounded-full">
											{activeMsisdnFilterCount}
										</span>
									)}
								</Button>
								{activeMsisdnFilterCount > 0 && (
									<Button
										variant="ghost"
										onClick={resetMsisdnFilters}
										className="text-gray-500 hover:text-gray-700 rounded-xl"
									>
										<X className="h-4 w-4 mr-2" />
										Clear Filters
									</Button>
								)}
							</div>
							<div className="text-sm text-gray-600 mt-4 md:mt-0">
								{isMsisdnSearching ? (
									<span>
										Showing {getMsisdnDataForTable().length} search results
									</span>
								) : (
									<span>
										Showing {(msisdnPageNumber - 1) * msisdnPageSize + 1} to{" "}
										{Math.min(
											msisdnPageNumber * msisdnPageSize,
											Array.isArray(msisdnReport?.data)
												? 0
												: msisdnReport?.data?.totalCount || 0
										)}{" "}
										of{" "}
										{Array.isArray(msisdnReport?.data)
											? 0
											: msisdnReport?.data?.totalCount || 0}{" "}
										numbers
									</span>
								)}
							</div>
						</div>

						{isMsisdnFilterExpanded && (
							<div className="p-6 border-b border-gray-100 bg-gray-50/50">
								<MsisdnSearchFilter
									state={msisdnFilters}
									onChange={handleMsisdnFilterChange}
									onReset={resetMsisdnFilters}
								/>
							</div>
						)}

						{/* Data Table */}
						<div className="p-6">
							{isLoadingMsisdnReport ? (
								<div className="space-y-4">
									<Skeleton className="h-12 w-full" />
									<Skeleton className="h-12 w-full" />
									<Skeleton className="h-12 w-full" />
									<Skeleton className="h-12 w-full" />
									<Skeleton className="h-12 w-full" />
								</div>
							) : getMsisdnDataForTable().length > 0 ? (
								<DataTable
									data={getMsisdnDataForTable()}
									columns={msisdnReportColumns}
									isLoading={isLoadingMsisdnReport}
								/>
							) : (
								<div className="text-center py-16">
									<Search className="w-16 h-16 mx-auto text-gray-300 mb-4" />
									<h3 className="text-xl font-semibold text-gray-900 mb-2">
										No MSISDN numbers found
									</h3>
									<p className="text-gray-600 max-w-md mx-auto">
										{isMsisdnSearching
											? "No MSISDN numbers match your search criteria. Try adjusting your filters."
											: "No MSISDN numbers have been added yet. Get started by adding your first number."}
									</p>
								</div>
							)}
						</div>
					</div>
				</TabsContent>
			</Tabs>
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
