import { useState } from "react";
import { Search, Users, Download, X } from "lucide-react";
import { DataTable } from "@/components/ui/data-table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useSubscribers } from "@/hooks/useSubscribers";
import { subscriberColumns } from "@/pages/subscribers/subscribers.columns";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
	getUniqueAgentNames,
	getUniqueNationalities,
	ID_TYPE_OPTIONS,
	SEX_OPTIONS,
	REGISTRATION_TYPES,
} from "@/utils/filter-utils";
import { FilterState } from "@/types/filter";
import { useAgents } from "@/hooks/useAgents";
import { DatePicker } from "@/components/ui/date-picker";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useDownloadReport } from "@/hooks/useReportDownload";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";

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
	const { allSubscribers, isLoadingSubscribers } = useSubscribers();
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

	const handleDateChange = (key: "fromDate" | "toDate") => (date?: Date) => {
		handleStateChange("date", { ...filters.date, [key]: date || null });
	};

	const handleAgentChange = (value: string) => {
		const selectedAgent = agentNames.find((agent) => agent.value === value);
		handleStateChange("agentName", value);
		handleStateChange("agentId", selectedAgent?.id || "");
	};

	const resetFilters = () => {
		setFilters(initialState);
		setSearchQuery("");
	};

	const handleExport = () => {
		// Use start/end of day for date range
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

	const filteredSubscribers = allSubscribers?.data?.subscriberDataDto?.filter((subscriber) => {
		const searchContent = [
			subscriber.surname,
			subscriber.givenName,
			subscriber.agentFirstName,
			subscriber.agentLastName,
			subscriber.nationality,
			subscriber.idType,
			subscriber.status,
			subscriber.subscriberMsisdn,
		]
			.filter(Boolean)
			.join(" ")
			.toLowerCase();

		const matchesSearch = searchQuery
			? searchContent.includes(searchQuery.toLowerCase())
			: true;

		const matchesNationality = filters.nationality
			? subscriber.nationality === filters.nationality
			: true;

		const matchesSex = filters.sex ? subscriber.sex === filters.sex : true;

		const matchesIdType = filters.idType ? subscriber.idType === filters.idType : true;

		const matchesAgent = filters.agentName
			? subscriber.agentFirstName?.toUpperCase() === filters.agentName
			: true;

		const matchesStatus =
			filters.status.length > 0 ? filters.status.includes(subscriber.status) : true;

		const matchesDateRange = () => {
			if (!filters.date.fromDate && !filters.date.toDate) return true;

			const subscriberDate = new Date(subscriber.createdAt);
			const fromDate = filters.date.fromDate ? getStartOfDay(filters.date.fromDate) : null;
			const toDate = filters.date.toDate ? getEndOfDay(filters.date.toDate) : null;

			if (fromDate && toDate) {
				return subscriberDate >= fromDate && subscriberDate <= toDate;
			}
			if (fromDate) {
				return subscriberDate >= fromDate;
			}
			if (toDate) {
				return subscriberDate <= toDate;
			}
			return true;
		};

		return (
			matchesSearch &&
			matchesNationality &&
			matchesSex &&
			matchesIdType &&
			matchesAgent &&
			matchesStatus &&
			matchesDateRange()
		);
	});

	const activeFilterCount =
		(filters.date.fromDate ? 1 : 0) +
		(filters.date.toDate ? 1 : 0) +
		(filters.agentName ? 1 : 0) +
		(filters.nationality ? 1 : 0) +
		(filters.sex ? 1 : 0) +
		(filters.idType ? 1 : 0) +
		(filters.status.length > 0 ? 1 : 0);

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
							<Badge variant="secondary" className="mr-1">
								{activeFilterCount}
							</Badge>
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

				{activeFilterCount > 0 && (
					<div className="flex flex-wrap gap-2 mb-4">
						{filters.date.fromDate && (
							<Badge variant="secondary" className="flex items-center gap-1">
								From: {filters.date.fromDate.toLocaleDateString()}
								<X
									className="h-3 w-3 cursor-pointer"
									onClick={() => handleDateChange("fromDate")(undefined)}
								/>
							</Badge>
						)}
						{filters.date.toDate && (
							<Badge variant="secondary" className="flex items-center gap-1">
								To: {filters.date.toDate.toLocaleDateString()}
								<X
									className="h-3 w-3 cursor-pointer"
									onClick={() => handleDateChange("toDate")(undefined)}
								/>
							</Badge>
						)}
						{filters.agentName && (
							<Badge variant="secondary" className="flex items-center gap-1">
								Agent: {filters.agentName}
								<X
									className="h-3 w-3 cursor-pointer"
									onClick={() => {
										handleStateChange("agentName", "");
										handleStateChange("agentId", "");
									}}
								/>
							</Badge>
						)}
						{filters.nationality && (
							<Badge variant="secondary" className="flex items-center gap-1">
								Nationality: {filters.nationality}
								<X
									className="h-3 w-3 cursor-pointer"
									onClick={() => handleStateChange("nationality", "")}
								/>
							</Badge>
						)}
						{filters.sex && (
							<Badge variant="secondary" className="flex items-center gap-1">
								Sex: {filters.sex === "F" ? "Female" : "Male"}
								<X
									className="h-3 w-3 cursor-pointer"
									onClick={() => handleStateChange("sex", null)}
								/>
							</Badge>
						)}
						{filters.idType && (
							<Badge variant="secondary" className="flex items-center gap-1">
								ID Type: {filters.idType}
								<X
									className="h-3 w-3 cursor-pointer"
									onClick={() => handleStateChange("idType", null)}
								/>
							</Badge>
						)}
						{filters.status.length > 0 && (
							<Badge variant="secondary" className="flex items-center gap-1">
								Type: {filters.status[0]}
								<X
									className="h-3 w-3 cursor-pointer"
									onClick={() => handleStateChange("status", [])}
								/>
							</Badge>
						)}
					</div>
				)}

				{isFilterExpanded && (
					<div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
						<div className="grid gap-4 md:grid-cols-3 lg:grid-cols-4">
							<div className="space-y-2 flex flex-col">
								<Label>From Date</Label>
								<DatePicker
									date={filters.date.fromDate || undefined}
									onSelect={handleDateChange("fromDate")}
								/>
							</div>

							<div className="space-y-2 flex flex-col">
								<Label>To Date</Label>
								<DatePicker
									date={filters.date.toDate || undefined}
									onSelect={handleDateChange("toDate")}
								/>
							</div>

							<div className="space-y-2 flex flex-col">
								<Label>Agent</Label>
								<Select value={filters.agentName} onValueChange={handleAgentChange}>
									<SelectTrigger>
										<SelectValue placeholder="Select agent" />
									</SelectTrigger>
									<SelectContent>
										{agentNames.map((agent) => (
											<SelectItem key={agent.id} value={agent.value}>
												{agent.label}
											</SelectItem>
										))}
									</SelectContent>
								</Select>
							</div>

							<div className="space-y-2 flex flex-col">
								<Label>Nationality</Label>
								<Select
									value={filters.nationality}
									onValueChange={(value) =>
										handleStateChange("nationality", value)
									}
								>
									<SelectTrigger>
										<SelectValue placeholder="Select nationality" />
									</SelectTrigger>
									<SelectContent>
										{nationalities.map((nationality) => (
											<SelectItem key={nationality} value={nationality}>
												{nationality}
											</SelectItem>
										))}
									</SelectContent>
								</Select>
							</div>

							<div className="space-y-2 flex flex-col">
								<Label>Sex</Label>
								<Select
									value={filters.sex || ""}
									onValueChange={(value) =>
										handleStateChange("sex", value || null)
									}
								>
									<SelectTrigger>
										<SelectValue placeholder="Select sex" />
									</SelectTrigger>
									<SelectContent>
										{SEX_OPTIONS.map((option) => (
											<SelectItem key={option.value} value={option.value}>
												{option.label}
											</SelectItem>
										))}
									</SelectContent>
								</Select>
							</div>

							<div className="space-y-2 flex flex-col">
								<Label>ID Type</Label>
								<Select
									value={filters.idType || ""}
									onValueChange={(value) =>
										handleStateChange("idType", value || null)
									}
								>
									<SelectTrigger>
										<SelectValue placeholder="Select ID type" />
									</SelectTrigger>
									<SelectContent>
										{ID_TYPE_OPTIONS.map((option) => (
											<SelectItem key={option.value} value={option.value}>
												{option.label}
											</SelectItem>
										))}
									</SelectContent>
								</Select>
							</div>

							<div className="space-y-2 flex flex-col">
								<Label>Registration Type</Label>
								<Select
									value={filters.status[0] || ""}
									onValueChange={(value) =>
										handleStateChange("status", value ? [value] : [])
									}
								>
									<SelectTrigger>
										<SelectValue placeholder="Select registration type" />
									</SelectTrigger>
									<SelectContent>
										{REGISTRATION_TYPES.map((type) => (
											<SelectItem key={type} value={type}>
												{type}
											</SelectItem>
										))}
									</SelectContent>
								</Select>
							</div>
						</div>
					</div>
				)}

				{isLoadingSubscribers ? (
					<div className="text-center py-12 bg-gray-50 rounded-lg border border-dashed">
						<Users className="h-12 w-12 mx-auto text-gray-300" />
						<h3 className="mt-4 text-lg font-medium text-gray-900">
							Loading subscribers...
						</h3>
					</div>
				) : filteredSubscribers && filteredSubscribers.length > 0 ? (
					<div>
						<p className="text-sm text-gray-500 mb-2">
							Showing {filteredSubscribers.length} of{" "}
							{allSubscribers?.data?.subscriberDataDto?.length || 0} subscribers
						</p>
						<DataTable
							data={filteredSubscribers}
							columns={subscriberColumns}
							isLoading={isLoadingSubscribers}
						/>
					</div>
				) : (
					<div className="text-center py-12 bg-gray-50 rounded-lg border border-dashed">
						<Users className="h-12 w-12 mx-auto text-gray-300" />
						<h3 className="mt-4 text-lg font-medium text-gray-900">
							No subscribers found
						</h3>
						<p className="mt-2 text-sm text-gray-500">
							Try adjusting your search or filter criteria.
						</p>
					</div>
				)}
			</div>
		</div>
	);
}
