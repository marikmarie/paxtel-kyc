import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable } from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useMsisdnReport, useSimInformation } from "@/hooks/useSims";
import { msisdnReportColumns } from "@/pages/companies/company-msisdn.columns";
import { simColumns } from "@/pages/sims/sims.columns";
import { CheckCircle, Search, Smartphone } from "lucide-react";
import { useState } from "react";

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

						<DataTable
							data={filteredSims || []}
							columns={simColumns}
							isLoading={isLoadingAllSims}
						/>
					</div>
				</TabsContent>

				<TabsContent value="msisdn">
					<DataTable
						data={msisdnReport?.data.totalNumbers || []}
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
							{Math.ceil(msisdnReport?.data?.totalCount || 0 / pageSize)}
						</span>
						<Button
							disabled={
								pageNumber >=
								Math.ceil(msisdnReport?.data.totalCount || 0 / pageSize)
							}
							onClick={() => setPagination(pageNumber + 1, pageSize)}
						>
							Next
						</Button>
					</div>
				</TabsContent>
			</Tabs>
		</div>
	);
}
