import { useState } from "react";
import { Search, Users, Download, Filter } from "lucide-react";
import { DataTable } from "@/components/ui/data-table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
	DialogFooter,
} from "@/components/ui/dialog";
import { useSubscribers } from "@/hooks/useSubscribers";
import { subscriberColumns } from "@/pages/subscribers/subscribers.columns";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { FilterControls } from "@/components/FilterControls";
import { getUniqueAgentNames, getUniqueNationalities } from "@/utils/filter-utils";
import { FilterState } from "@/types/filter";
import { useAgents } from "@/hooks/useAgents";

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

export default function SubscribersList() {
	const { allSubscribers, isLoadingSubscribers, filterSubscribers, resetFilters } =
		useSubscribers();
	const [searchQuery, setSearchQuery] = useState("");
	const [filterOpen, setFilterOpen] = useState(false);
	const [filters, setFilters] = useState<FilterState>(initialState);

	const { agents } = useAgents();

	const handleStateChange = (key: keyof FilterState, value: any) => {
		setFilters((prev) => ({ ...prev, [key]: value }));
	};

	const handleApplyFilters = () => {
		filterSubscribers({
			...filters,
			userId: "123",
		});
		setFilterOpen(false);
	};

	const handleClear = () => {
		setFilters(initialState);
		resetFilters();
		setFilterOpen(false);
	};

	const filteredSubscribers = allSubscribers?.data?.subscriberDataDto?.filter((subscriber) => {
		const searchContent = [
			subscriber.surname,
			subscriber.givenName,
			subscriber.agentFirstName,
			subscriber.agentLastName,
			subscriber.nationality,
			subscriber.idType,
			subscriber.status,
		]
			.filter(Boolean)
			.join(" ")
			.toLowerCase();

		const matchesSearch = searchQuery
			? searchContent.includes(searchQuery.toLowerCase())
			: true;

		return matchesSearch;
	});

	return (
		<div className="space-y-6 p-6">
			<div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
				<div>
					<h1 className="text-2xl font-bold text-gray-900">Subscribers</h1>
					<p className="text-sm text-gray-500">Manage and track your subscriber base</p>
				</div>

				<div className="flex gap-2">
					<Dialog open={filterOpen} onOpenChange={setFilterOpen}>
						<DialogTrigger asChild>
							<Button variant="outline" className="flex items-center gap-2">
								<Filter className="h-4 w-4" />
								<span>Filter</span>
							</Button>
						</DialogTrigger>
						<DialogContent className="sm:max-w-[600px]">
							<DialogHeader>
								<DialogTitle>Filter Subscribers</DialogTitle>
							</DialogHeader>
							<div className="py-4">
								<FilterControls
									state={filters}
									onChange={handleStateChange}
									agentNames={getUniqueAgentNames(
										agents?.data?.salesAgentsData || []
									)}
									nationalities={getUniqueNationalities(
										allSubscribers?.data?.subscriberDataDto || []
									)}
								/>
							</div>
							<DialogFooter>
								<Button variant="outline" onClick={handleClear}>
									Reset
								</Button>
								<Button onClick={handleApplyFilters}>Apply Filters</Button>
							</DialogFooter>
						</DialogContent>
					</Dialog>

					<Button variant="outline" className="flex items-center gap-2">
						<Download className="h-4 w-4" />
						<span>Export</span>
					</Button>
				</div>
			</div>

			{/* Statistics Cards */}
			<div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
				{isLoadingSubscribers
					? Array(4)
							.fill(0)
							.map((_, index) => <Skeleton key={index} className="h-24 w-full" />)
					: [
							{
								label: "Today",
								value: allSubscribers?.data.totalDaily || 0,
								icon: <Users className="h-4 w-4 text-blue-500" />,
								change: "+2",
								changeType: "increase",
							},
							{
								label: "This Week",
								value: allSubscribers?.data.totalWeekly || 0,
								icon: <Users className="h-4 w-4 text-green-500" />,
								change: "+8",
								changeType: "increase",
							},
							{
								label: "This Month",
								value: allSubscribers?.data.totalMonthly || 0,
								icon: <Users className="h-4 w-4 text-purple-500" />,
								change: "+12",
								changeType: "increase",
							},
							{
								label: "Total",
								value: allSubscribers?.data.totalSubscribers || 0,
								icon: <Users className="h-4 w-4 text-gray-500" />,
								change: "+5%",
								changeType: "increase",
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
									<p
										className={`text-xs mt-1 ${
											stat.changeType === "increase"
												? "text-green-600"
												: "text-red-600"
										}`}
									>
										{stat.change} from previous period
									</p>
								</CardContent>
							</Card>
					  ))}
			</div>

			<div className="bg-white rounded-lg">
				<div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-4 gap-4">
					<div className="flex flex-col md:flex-row gap-2 w-full md:w-auto">
						<div className="relative w-full md:w-64">
							<Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
							<Input
								placeholder="Search subscribers..."
								value={searchQuery}
								onChange={(e) => setSearchQuery(e.target.value)}
								className="pl-8"
							/>
						</div>
					</div>
				</div>

				{isLoadingSubscribers ? (
					<div className="text-center py-12 bg-gray-50 rounded-lg border border-dashed">
						<Users className="h-12 w-12 mx-auto text-gray-300" />
						<h3 className="mt-4 text-lg font-medium text-gray-900">
							Loading subscribers...
						</h3>
					</div>
				) : filteredSubscribers && filteredSubscribers.length > 0 ? (
					<DataTable
						data={filteredSubscribers}
						columns={subscriberColumns}
						isLoading={isLoadingSubscribers}
					/>
				) : (
					<div className="text-center py-12 bg-gray-50 rounded-lg border border-dashed">
						<Users className="h-12 w-12 mx-auto text-gray-300" />
						<h3 className="mt-4 text-lg font-medium text-gray-900">
							No subscribers found
						</h3>
						<p className="mt-2 text-sm text-gray-500">
							{searchQuery ||
								Object.keys(filters).some((k) =>
									k === "status"
										? filters.status?.length && filters.status?.length > 0
										: filters[k as keyof FilterState]
								)}
							? "Try adjusting your search or filter criteria." : "Start by adding a
							new subscriber."
						</p>
					</div>
				)}
			</div>
		</div>
	);
}
