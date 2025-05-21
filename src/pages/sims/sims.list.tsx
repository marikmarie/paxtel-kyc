import { useState } from "react";
import { Search, Smartphone, CheckCircle, Loader2 } from "lucide-react";
import { DataTable } from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";
import { simColumns } from "@/pages/sims/sims.columns";
import { useSimInformation, useMsisdnReport } from "@/hooks/useSims";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { msisdnReportColumns } from "@/pages/companies/company-msisdn.columns";

export default function SimsList() {
	const { sims, isLoadingAllSims } = useSimInformation();
	const [searchQuery, setSearchQuery] = useState("");
	const [tab, setTab] = useState("sims");

	const { msisdnReport, isLoadingMsisdnReport, pageNumber, pageSize, setPagination } =
		useMsisdnReport();

	const filteredSims = sims?.data?.sims?.filter((sim) => {
		const searchContent = [sim.phoneNumber, sim.imsi, sim.iccid, sim.id.toString()]
			.filter(Boolean)
			.join(" ")
			.toLowerCase();

		const matchesSearch = searchContent.includes(searchQuery.toLowerCase());

		return matchesSearch;
	});

	return (
		<div className="space-y-6 p-6">
			<div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
				<div>
					<h1 className="text-2xl font-bold text-gray-900">SIM Cards</h1>
					<p className="text-sm text-gray-500">Manage and track your SIM cards</p>
				</div>
			</div>

			<Tabs value={tab} onValueChange={setTab} className="w-full">
				<TabsList className="mb-4">
					<TabsTrigger value="sims">SIMs</TabsTrigger>
					<TabsTrigger value="msisdn">MSISDN Report</TabsTrigger>
				</TabsList>

				<TabsContent value="sims">
					{/* Stats Cards */}
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						<Card>
							<CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
								<CardTitle className="text-sm font-medium">
									Total SIM Cards
								</CardTitle>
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
								<CardTitle className="text-sm font-medium">
									Assigned ICCIDs
								</CardTitle>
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

					<div className="bg-white rounded-lg">
						<div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-4 gap-4">
							<div className="flex flex-col md:flex-row gap-2 w-full md:w-auto">
								<div className="relative w-full mt-2 md:w-64">
									<Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
									<Input
										placeholder="Search SIMs..."
										value={searchQuery}
										onChange={(e) => setSearchQuery(e.target.value)}
										className="pl-8"
									/>
								</div>
							</div>
						</div>

						{isLoadingAllSims ? (
							<Loader2 className="h-12 w-12 mx-auto text-gray-300" />
						) : filteredSims && filteredSims.length > 0 ? (
							<DataTable
								data={filteredSims}
								columns={simColumns}
								isLoading={isLoadingAllSims}
							/>
						) : (
							<div className="text-center py-12 bg-gray-50 rounded-lg border border-dashed">
								<Smartphone className="h-12 w-12 mx-auto text-gray-300" />
								<h3 className="mt-4 text-lg font-medium text-gray-900">
									No SIM cards found
								</h3>
								<p className="mt-2 text-sm text-gray-500">
									{searchQuery
										? "Try adjusting your search or filter criteria."
										: "Start by adding a new SIM card."}
								</p>
							</div>
						)}
					</div>
				</TabsContent>

				<TabsContent value="msisdn">
					<Card>
						<CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
							<CardTitle className="text-sm font-medium">MSISDN Report</CardTitle>
						</CardHeader>
						<CardContent>
							{isLoadingMsisdnReport ? (
								<Loader2 className="h-12 w-12 mx-auto text-gray-300" />
							) : msisdnReport && msisdnReport.data.totalNumbers.length > 0 ? (
								<>
									<DataTable
										data={msisdnReport.data.totalNumbers}
										columns={msisdnReportColumns}
										isLoading={isLoadingMsisdnReport}
									/>
									<div className="flex justify-between items-center mt-4">
										<Button
											disabled={pageNumber === 1}
											onClick={() => setPagination(pageNumber - 1, pageSize)}
										>
											Previous
										</Button>
										<span>
											Page {pageNumber} of{" "}
											{Math.ceil(msisdnReport.data.totalCount / pageSize)}
										</span>
										<Button
											disabled={
												pageNumber >=
												Math.ceil(msisdnReport.data.totalCount / pageSize)
											}
											onClick={() => setPagination(pageNumber + 1, pageSize)}
										>
											Next
										</Button>
									</div>
								</>
							) : (
								<div className="text-center py-12 bg-gray-50 rounded-lg border border-dashed">
									<Smartphone className="h-12 w-12 mx-auto text-gray-300" />
									<h3 className="mt-4 text-lg font-medium text-gray-900">
										No MSISDN report data found
									</h3>
									<p className="mt-2 text-sm text-gray-500">
										No report data available.
									</p>
								</div>
							)}
						</CardContent>
					</Card>
				</TabsContent>
			</Tabs>
		</div>
	);
}
