import { useState } from "react";
import { Search, Smartphone, CheckCircle } from "lucide-react";
import { DataTable } from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";
import { simColumns } from "@/pages/sims/sims.columns";
import { useSimInformation } from "@/hooks/useSims";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function SimsList() {
	const { sims, isLoadingAllSims } = useSimInformation();
	const [searchQuery, setSearchQuery] = useState("");

	const filteredSims = sims?.data?.sims?.filter((sim) => {
		const searchContent = [sim.phoneNumber, sim.imsi, sim.iccid, sim.id.toString()]
			.filter(Boolean)
			.join(" ")
			.toLowerCase();

		const matchesSearch = searchContent.includes(searchQuery.toLowerCase());

		return matchesSearch;
	});

	console.log(sims?.data.assignedIccids);
	console.log(sims?.data.totalSimCards);

	return (
		<div className="space-y-6 p-6">
			<div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
				<div>
					<h1 className="text-2xl font-bold text-gray-900">SIM Cards</h1>
					<p className="text-sm text-gray-500">Manage and track your SIM cards</p>
				</div>
			</div>

			{/* Stats Cards */}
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

			<div className="bg-white rounded-lg">
				<div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-4 gap-4">
					<div className="flex flex-col md:flex-row gap-2 w-full md:w-auto">
						<div className="relative w-full md:w-64">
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
					<div className="text-center py-12 bg-gray-50 rounded-lg border border-dashed">
						<Smartphone className="h-12 w-12 mx-auto text-gray-300" />
						<h3 className="mt-4 text-lg font-medium text-gray-900">
							Loading SIM cards...
						</h3>
					</div>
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
		</div>
	);
}
