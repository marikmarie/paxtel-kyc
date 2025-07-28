import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable } from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";
import {
	Pagination,
	PaginationContent,
	PaginationEllipsis,
	PaginationItem,
	PaginationLink,
	PaginationNext,
	PaginationPrevious,
} from "@/components/ui/pagination";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useMsisdnReport, useSimInformation } from "@/hooks/useSims";
import { msisdnReportColumns } from "@/pages/companies/company-msisdn.columns";
import { simColumns } from "@/pages/sims/sims.columns";
import { CheckCircle, Search, Smartphone } from "lucide-react";
import { useMemo, useState } from "react";

export default function SimsList() {
	const [searchQuery, setSearchQuery] = useState("");
	const [tab, setTab] = useState("sims");
	const [pageSize, setPageSize] = useState(10);

	const {
		sims,
		isLoadingAllSims,
		pageNumber,
		setPagination,
		goToPage,
		nextPage,
		previousPage,
		totalPages,
		totalCount,
	} = useSimInformation(undefined, 1, pageSize);

	const {
		msisdnReport,
		isLoadingMsisdnReport,
		pageNumber: msisdnPageNumber,
		pageSize: msisdnPageSize,
		setPagination: setMsisdnPagination,
	} = useMsisdnReport();

	// Filter SIMs based on search query
	const filteredSims = useMemo(() => {
		if (!sims?.data?.sims) return [];

		if (!searchQuery.trim()) {
			return sims.data.sims;
		}

		return sims.data.sims.filter((sim) => {
			const searchContent = [sim.phoneNumber, sim.imsi, sim.iccid, sim.id.toString()]
				.filter(Boolean)
				.join(" ")
				.toLowerCase();
			return searchContent.includes(searchQuery.toLowerCase());
		});
	}, [sims?.data?.sims, searchQuery]);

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

	const handlePageSizeChange = (newPageSize: string) => {
		const size = parseInt(newPageSize);
		setPageSize(size);
		setPagination(1, size);
	};

	return (
		<div className="space-y-6">
			<div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
				<div>
					<h1 className="text-2xl font-bold text-gray-900">SIM Cards</h1>
					<p className="text-sm text-gray-500">Manage and track your SIM cards</p>
				</div>
			</div>

			<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
				<Card>
					<CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
						<CardTitle className="text-sm font-medium">Total SIM Cards</CardTitle>
						<Smartphone className="h-4 w-4 text-blue-600" />
					</CardHeader>
					<CardContent>
						{isLoadingAllSims ? (
							<Skeleton className="h-8 w-24" />
						) : (
							<div className="text-2xl font-bold">
								{sims?.data?.totalSimCards || 0}
							</div>
						)}
					</CardContent>
				</Card>
				<Card>
					<CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
						<CardTitle className="text-sm font-medium">Assigned ICCIDs</CardTitle>
						<CheckCircle className="h-4 w-4 text-green-600" />
					</CardHeader>
					<CardContent>
						{isLoadingAllSims ? (
							<Skeleton className="h-8 w-24" />
						) : (
							<div className="text-2xl font-bold">
								{sims?.data?.assignedIccids || 0}
							</div>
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
								<div className="relative w-full md:w-64">
									<Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
									<Input
										placeholder="Search SIMs..."
										value={searchQuery}
										onChange={(e) => setSearchQuery(e.target.value)}
										className="pl-8"
									/>
								</div>
								<div className="flex items-center gap-2">
									<span className="text-sm text-gray-600">Show:</span>
									<Select
										value={pageSize.toString()}
										onValueChange={handlePageSizeChange}
									>
										<SelectTrigger className="w-20">
											<SelectValue />
										</SelectTrigger>
										<SelectContent>
											<SelectItem value="5">5</SelectItem>
											<SelectItem value="10">10</SelectItem>
											<SelectItem value="20">20</SelectItem>
											<SelectItem value="50">50</SelectItem>
										</SelectContent>
									</Select>
									<span className="text-sm text-gray-600">per page</span>
								</div>
							</div>
							<div className="text-sm text-gray-600">
								{searchQuery ? (
									<span>
										Showing {filteredSims.length} of{" "}
										{sims?.data?.totalSimCards || 0} SIMs
									</span>
								) : (
									<span>
										Showing {(pageNumber - 1) * pageSize + 1} to{" "}
										{Math.min(pageNumber * pageSize, totalCount)} of{" "}
										{totalCount} SIMs
									</span>
								)}
							</div>
						</div>

						<DataTable
							data={searchQuery ? filteredSims : sims?.data?.sims || []}
							columns={simColumns}
							isLoading={isLoadingAllSims}
						/>

						<div className="flex items-center justify-between mt-6">
							<div className="text-sm text-gray-600">
								Page {pageNumber} of {totalPages}
							</div>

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
				</TabsContent>

				<TabsContent value="msisdn">
					<div className="bg-white rounded-lg">
						<DataTable
							data={msisdnReport?.data.totalNumbers || []}
							columns={msisdnReportColumns}
							isLoading={isLoadingMsisdnReport}
						/>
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
								{Math.ceil((msisdnReport?.data?.totalCount || 0) / msisdnPageSize)}
							</span>
							<Button
								disabled={
									msisdnPageNumber >=
									Math.ceil((msisdnReport?.data.totalCount || 0) / msisdnPageSize)
								}
								onClick={() =>
									setMsisdnPagination(msisdnPageNumber + 1, msisdnPageSize)
								}
							>
								Next
							</Button>
						</div>
					</div>
				</TabsContent>
			</Tabs>
		</div>
	);
}
