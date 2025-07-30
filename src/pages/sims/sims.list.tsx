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
import { SimSearchFilter } from "@/components/SimSearchFilter";
import { MsisdnSearchFilter } from "@/components/MsisdnSearchFilter";
import { SimFilterState, MsisdnFilterState } from "@/types/filter";
import { CheckCircle, Smartphone, Filter } from "lucide-react";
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
		setPagination: setMsisdnPagination,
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
			return Array.isArray(sims?.data) ? sims.data : [];
		}
		return sims?.data?.sims || [];
	};

	const getMsisdnData = () => {
		if (isMsisdnSearching) {
			return Array.isArray(msisdnReport?.data) ? msisdnReport.data : [];
		}
		return msisdnReport?.data && !Array.isArray(msisdnReport.data)
			? msisdnReport.data.totalNumbers || []
			: [];
	};

	// Get statistics based on search state
	const getSimStats = () => {
		if (isSimSearching) {
			const searchCount = Array.isArray(sims?.data) ? sims.data.length : 0;
			return {
				totalSimCards: searchCount,
				assignedIccids: searchCount,
			};
		}
		return {
			totalSimCards:
				sims?.data && !Array.isArray(sims.data) ? sims.data.totalSimCards || 0 : 0,
			assignedIccids:
				sims?.data && !Array.isArray(sims.data) ? sims.data.assignedIccids || 0 : 0,
		};
	};

	const getMsisdnStats = () => {
		if (isMsisdnSearching) {
			const searchCount = Array.isArray(msisdnReport?.data) ? msisdnReport.data.length : 0;
			return {
				totalCount: searchCount,
			};
		}
		return {
			totalCount:
				msisdnReport?.data && !Array.isArray(msisdnReport.data)
					? msisdnReport.data.totalCount || 0
					: 0,
		};
	};

	const simStats = getSimStats();
	const msisdnStats = getMsisdnStats();

	// Generate pagination items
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
					<h1 className="text-2xl font-bold text-gray-900">SIM Cards</h1>
					<p className="text-sm text-gray-500">
						{isSimSearching ? "Search results" : "Manage and track your SIM cards"}
					</p>
				</div>
			</div>

			<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
				<Card>
					<CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
						<CardTitle className="text-sm font-medium">
							{isSimSearching ? "Search Results" : "Total SIM Cards"}
						</CardTitle>
						<Smartphone className="h-4 w-4 text-blue-600" />
					</CardHeader>
					<CardContent>
						{isLoadingAllSims ? (
							<Skeleton className="h-8 w-24" />
						) : (
							<div className="text-2xl font-bold">{simStats.totalSimCards}</div>
						)}
					</CardContent>
				</Card>
				<Card>
					<CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
						<CardTitle className="text-sm font-medium">
							{isSimSearching ? "Search Results" : "Assigned ICCIDs"}
						</CardTitle>
						<CheckCircle className="h-4 w-4 text-green-600" />
					</CardHeader>
					<CardContent>
						{isLoadingAllSims ? (
							<Skeleton className="h-8 w-24" />
						) : (
							<div className="text-2xl font-bold">{simStats.assignedIccids}</div>
						)}
					</CardContent>
				</Card>
			</div>

			<Tabs value={tab} onValueChange={setTab}>
				<TabsList className="mb-4">
					<TabsTrigger value="sims">SIMs</TabsTrigger>
					<TabsTrigger value="msisdn">MSISDN Report</TabsTrigger>
				</TabsList>

				<TabsContent value="sims">
					<div className="bg-white rounded-lg">
						<div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6 gap-4">
							<div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
								<Button
									variant="outline"
									onClick={() => setIsSimFilterExpanded(!isSimFilterExpanded)}
									className="flex items-center gap-2"
								>
									<Filter className="h-4 w-4" />
									{isSimFilterExpanded ? "Hide Filters" : "Show Filters"}
								</Button>
							</div>
							<div className="text-sm text-gray-600">
								{isSimSearching ? (
									<span>Showing {getSimData().length} search results</span>
								) : (
									<span>
										Showing {(pageNumber - 1) * 10 + 1} to{" "}
										{Math.min(pageNumber * 10, totalCount)} of {totalCount} SIMs
									</span>
								)}
							</div>
						</div>

						{isSimFilterExpanded && (
							<div className="mb-6">
								<SimSearchFilter
									state={simFilters}
									onChange={handleSimFilterChange}
									onReset={resetSimFilters}
								/>
							</div>
						)}

						<DataTable
							data={getSimData()}
							columns={simColumns}
							isLoading={isLoadingAllSims}
						/>

						{!isSimSearching && (
							<div className="mt-6">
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
						)}
					</div>
				</TabsContent>

				<TabsContent value="msisdn">
					<div className="bg-white rounded-lg">
						{/* MSISDN Statistics Cards */}
						<div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
							<Card>
								<CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
									<CardTitle className="text-sm font-medium">
										{isMsisdnSearching ? "Search Results" : "Total Numbers"}
									</CardTitle>
									<Smartphone className="h-4 w-4 text-blue-600" />
								</CardHeader>
								<CardContent>
									{isLoadingMsisdnReport ? (
										<Skeleton className="h-8 w-24" />
									) : (
										<div className="text-2xl font-bold">
											{isMsisdnSearching
												? getMsisdnData().length
												: msisdnReport?.data &&
												  !Array.isArray(msisdnReport.data)
												? msisdnReport.data.totalCount || 0
												: 0}
										</div>
									)}
								</CardContent>
							</Card>
							<Card>
								<CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
									<CardTitle className="text-sm font-medium">
										{isMsisdnSearching
											? "Search Results"
											: "Subscriber Numbers"}
									</CardTitle>
									<CheckCircle className="h-4 w-4 text-green-600" />
								</CardHeader>
								<CardContent>
									{isLoadingMsisdnReport ? (
										<Skeleton className="h-8 w-24" />
									) : (
										<div className="text-2xl font-bold">
											{isMsisdnSearching
												? getMsisdnData().length
												: msisdnReport?.data &&
												  !Array.isArray(msisdnReport.data)
												? msisdnReport.data.subscriberNumbers || 0
												: 0}
										</div>
									)}
								</CardContent>
							</Card>
							<Card>
								<CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
									<CardTitle className="text-sm font-medium">
										{isMsisdnSearching ? "Search Results" : "Company Numbers"}
									</CardTitle>
									<CheckCircle className="h-4 w-4 text-purple-600" />
								</CardHeader>
								<CardContent>
									{isLoadingMsisdnReport ? (
										<Skeleton className="h-8 w-24" />
									) : (
										<div className="text-2xl font-bold">
											{isMsisdnSearching
												? getMsisdnData().length
												: msisdnReport?.data &&
												  !Array.isArray(msisdnReport.data)
												? msisdnReport.data.companyNumbers || 0
												: 0}
										</div>
									)}
								</CardContent>
							</Card>
							<Card>
								<CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
									<CardTitle className="text-sm font-medium">
										{isMsisdnSearching ? "Search Results" : "Tenant Numbers"}
									</CardTitle>
									<CheckCircle className="h-4 w-4 text-orange-600" />
								</CardHeader>
								<CardContent>
									{isLoadingMsisdnReport ? (
										<Skeleton className="h-8 w-24" />
									) : (
										<div className="text-2xl font-bold">
											{isMsisdnSearching
												? getMsisdnData().length
												: msisdnReport?.data &&
												  !Array.isArray(msisdnReport.data)
												? msisdnReport.data.tenantNumbers || 0
												: 0}
										</div>
									)}
								</CardContent>
							</Card>
						</div>

						<div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6 gap-4">
							<div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
								<Button
									variant="outline"
									onClick={() =>
										setIsMsisdnFilterExpanded(!isMsisdnFilterExpanded)
									}
									className="flex items-center gap-2"
								>
									<Filter className="h-4 w-4" />
									{isMsisdnFilterExpanded ? "Hide Filters" : "Show Filters"}
								</Button>
							</div>
							<div className="text-sm text-gray-600">
								{isMsisdnSearching ? (
									<span>Showing {getMsisdnData().length} search results</span>
								) : (
									<span>
										Page {msisdnPageNumber} of{" "}
										{Math.ceil(msisdnStats.totalCount / msisdnPageSize)}
									</span>
								)}
							</div>
						</div>

						{isMsisdnFilterExpanded && (
							<div className="mb-6">
								<MsisdnSearchFilter
									state={msisdnFilters}
									onChange={handleMsisdnFilterChange}
									onReset={resetMsisdnFilters}
								/>
							</div>
						)}

						<DataTable
							data={getMsisdnData()}
							columns={msisdnReportColumns}
							isLoading={isLoadingMsisdnReport}
						/>

						{!isMsisdnSearching && (
							<div className="flex justify-between items-center mt-6">
								<Button
									disabled={msisdnPageNumber === 1}
									onClick={() =>
										setMsisdnPagination(msisdnPageNumber - 1, msisdnPageSize)
									}
								>
									Previous
								</Button>
								<span className="text-sm text-gray-600">
									Page {msisdnPageNumber} of{" "}
									{Math.ceil(msisdnStats.totalCount / msisdnPageSize)}
								</span>
								<Button
									disabled={
										msisdnPageNumber >=
										Math.ceil(msisdnStats.totalCount / msisdnPageSize)
									}
									onClick={() =>
										setMsisdnPagination(msisdnPageNumber + 1, msisdnPageSize)
									}
								>
									Next
								</Button>
							</div>
						)}
					</div>
				</TabsContent>
			</Tabs>
		</div>
	);
}
