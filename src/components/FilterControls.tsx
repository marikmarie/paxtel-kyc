import { Badge } from "@/components/ui/badge";
import { DatePicker } from "@/components/ui/date-picker";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { FilterState, IdType, Sex } from "@/types/filter";
import { ID_TYPE_OPTIONS, REGISTRATION_TYPES, SEX_OPTIONS } from "@/utils/filter-utils";
import { X, Search, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";

interface FilterControlsProps {
	state: FilterState;
	onChange: (key: keyof FilterState, value: any) => void;
	agentNames: Array<{ value: string; label: string; id: string }>;
	distributorNames: Array<{ value: string; label: string; id: string }>;
	nationalities: string[];
	onReset: () => void;
}

export function FilterControls({
	state,
	onChange,
	agentNames,
	distributorNames,
	onReset,
}: FilterControlsProps) {
	const [isTyping, setIsTyping] = useState(false);
	const [typingTimeout, setTypingTimeout] = useState<NodeJS.Timeout | null>(null);

	// Track typing state for search fields
	const handleSearchChange = (key: keyof FilterState, value: any) => {
		onChange(key, value);

		// Set typing indicator
		setIsTyping(true);

		// Clear existing timeout
		if (typingTimeout) {
			clearTimeout(typingTimeout);
		}

		// Set new timeout to clear typing indicator after 500ms (matching debounce delay)
		const timeout = setTimeout(() => {
			setIsTyping(false);
		}, 500);

		setTypingTimeout(timeout);
	};

	// Cleanup timeout on unmount
	useEffect(() => {
		return () => {
			if (typingTimeout) {
				clearTimeout(typingTimeout);
			}
		};
	}, [typingTimeout]);

	const handleDateChange = (key: "fromDate" | "toDate") => (date?: Date) => {
		onChange("date", { ...state.date, [key]: date || null });
	};

	const handleAgentChange = (value: string) => {
		const selectedAgent = agentNames.find((agent) => agent.value === value);
		onChange("agentName", value);
		onChange("agentId", selectedAgent?.id || "");
		onChange("userId", selectedAgent?.id || "");
	};

	const handleDistributorChange = (value: string) => {
		const selectedDistributor = distributorNames.find((d) => d.value === value);
		onChange("distributorName", value);
		onChange("distributorId", selectedDistributor?.id || "");
	};

	const activeFilterCount =
		(state.date.fromDate ? 1 : 0) +
		(state.date.toDate ? 1 : 0) +
		(state.agentName ? 1 : 0) +
		(state.nationality ? 1 : 0) +
		(state.sex ? 1 : 0) +
		(state.idType ? 1 : 0) +
		(state.status.length > 0 ? 1 : 0) +
		(state.searchId ? 1 : 0) +
		(state.searchSurname ? 1 : 0) +
		(state.searchGivenName ? 1 : 0) +
		(state.searchIdNumber ? 1 : 0) +
		(state.searchMsisdn ? 1 : 0);

	return (
		<div className="space-y-4 w-full bg-white border border-gray-200 rounded-lg shadow-sm p-4 flex flex-col gap-4">
			{activeFilterCount > 0 && (
				<div className="flex flex-wrap gap-2">
					{state.date.fromDate && (
						<Badge className="text-white flex items-center gap-1">
							From: {state.date.fromDate.toLocaleDateString()}
							<X
								className="h-3 w-3 cursor-pointer"
								onClick={() => handleDateChange("fromDate")(undefined)}
							/>
						</Badge>
					)}
					{state.date.toDate && (
						<Badge className="text-white flex items-center gap-1">
							To: {state.date.toDate.toLocaleDateString()}
							<X
								className="h-3 w-3 cursor-pointer"
								onClick={() => handleDateChange("toDate")(undefined)}
							/>
						</Badge>
					)}
					{state.agentName && (
						<Badge className="text-white flex items-center gap-1">
							Agent: {state.agentName}
							<X
								className="h-3 w-3 cursor-pointer"
								onClick={() => {
									onChange("agentName", "");
									onChange("agentId", "");
								}}
							/>
						</Badge>
					)}
					{state.nationality && (
						<Badge className="text-white flex items-center gap-1">
							Nationality: {state.nationality}
							<X
								className="h-3 w-3 cursor-pointer"
								onClick={() => onChange("nationality", "")}
							/>
						</Badge>
					)}
					{state.sex && (
						<Badge className="text-white flex items-center gap-1">
							Sex: {state.sex === "F" ? "Female" : "Male"}
							<X
								className="h-3 w-3 cursor-pointer"
								onClick={() => onChange("sex", null)}
							/>
						</Badge>
					)}
					{state.idType && (
						<Badge className="text-white flex items-center gap-1">
							ID Type: {state.idType}
							<X
								className="h-3 w-3 cursor-pointer"
								onClick={() => onChange("idType", null)}
							/>
						</Badge>
					)}
					{state.status.length > 0 && (
						<Badge className="text-white flex items-center gap-1">
							Type: {state.status[0]}
							<X
								className="h-3 w-3 cursor-pointer"
								onClick={() => onChange("status", [])}
							/>
						</Badge>
					)}
					{state.searchId && (
						<Badge className="text-white flex items-center gap-1">
							ID: {state.searchId}
							<X
								className="h-3 w-3 cursor-pointer"
								onClick={() => onChange("searchId", undefined)}
							/>
						</Badge>
					)}
					{state.searchSurname && (
						<Badge className="text-white flex items-center gap-1">
							Surname: {state.searchSurname}
							<X
								className="h-3 w-3 cursor-pointer"
								onClick={() => onChange("searchSurname", "")}
							/>
						</Badge>
					)}
					{state.searchGivenName && (
						<Badge className="text-white flex items-center gap-1">
							Given Name: {state.searchGivenName}
							<X
								className="h-3 w-3 cursor-pointer"
								onClick={() => onChange("searchGivenName", "")}
							/>
						</Badge>
					)}
					{state.searchIdNumber && (
						<Badge className="text-white flex items-center gap-1">
							ID Number: {state.searchIdNumber}
							<X
								className="h-3 w-3 cursor-pointer"
								onClick={() => onChange("searchIdNumber", "")}
							/>
						</Badge>
					)}
					{state.searchMsisdn && (
						<Badge className="text-white flex items-center gap-1">
							MSISDN: {state.searchMsisdn}
							<X
								className="h-3 w-3 cursor-pointer"
								onClick={() => onChange("searchMsisdn", "")}
							/>
						</Badge>
					)}
				</div>
			)}

			{/* Search Section */}
			<div className="border-b border-gray-200 pb-4">
				<div className="flex items-center gap-2 mb-4">
					<Search className="h-4 w-4 text-gray-500" />
					<h3 className="text-sm font-medium text-gray-700">Search Subscribers</h3>
					{(state.searchId ||
						state.searchSurname ||
						state.searchGivenName ||
						state.searchIdNumber ||
						state.searchMsisdn) && (
						<Badge variant="secondary" className="ml-2">
							Search Active
						</Badge>
					)}
					{isTyping && (
						<Badge variant="outline" className="ml-2 flex items-center gap-1">
							<Loader2 className="h-3 w-3 animate-spin" />
							Typing...
						</Badge>
					)}
				</div>
				<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
					<div className="space-y-2">
						<Label>Subscriber ID</Label>
						<Input
							type="number"
							placeholder="Enter ID"
							value={state.searchId || ""}
							onChange={(e) =>
								handleSearchChange(
									"searchId",
									e.target.value ? Number(e.target.value) : undefined
								)
							}
						/>
					</div>

					<div className="space-y-2">
						<Label>Surname</Label>
						<Input
							placeholder="Enter surname"
							value={state.searchSurname}
							onChange={(e) => handleSearchChange("searchSurname", e.target.value)}
						/>
					</div>

					<div className="space-y-2">
						<Label>Given Name</Label>
						<Input
							placeholder="Enter given name"
							value={state.searchGivenName}
							onChange={(e) => handleSearchChange("searchGivenName", e.target.value)}
						/>
					</div>

					<div className="space-y-2">
						<Label>ID Number</Label>
						<Input
							placeholder="Enter ID number"
							value={state.searchIdNumber}
							onChange={(e) => handleSearchChange("searchIdNumber", e.target.value)}
						/>
					</div>

					<div className="space-y-2">
						<Label>MSISDN</Label>
						<Input
							placeholder="Enter MSISDN"
							value={state.searchMsisdn}
							onChange={(e) => handleSearchChange("searchMsisdn", e.target.value)}
						/>
					</div>
				</div>
			</div>

			{/* Filter Section */}
			<div className="border-b border-gray-200 pb-4">
				<h3 className="text-sm font-medium text-gray-700 mb-4">Filter Options</h3>
				<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
					<div className="space-y-2">
						<div className="flex items-center gap-2">
							<Label>From Date</Label>
						</div>
						<DatePicker
							date={state.date.fromDate || undefined}
							onSelect={handleDateChange("fromDate")}
						/>
					</div>

					<div className="space-y-2">
						<div className="flex items-center gap-2">
							<Label>To Date</Label>
						</div>
						<DatePicker
							date={state.date.toDate || undefined}
							onSelect={handleDateChange("toDate")}
						/>
					</div>

					<div className="space-y-2">
						<div className="flex items-center gap-2">
							<Label>Agent</Label>
						</div>
						<Select value={state.agentName} onValueChange={handleAgentChange}>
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

					<div className="space-y-2">
						<div className="flex items-center gap-2">
							<Label>Distributor</Label>
						</div>
						<Select
							value={state.distributorName}
							onValueChange={handleDistributorChange}
						>
							<SelectTrigger>
								<SelectValue placeholder="Select distributor" />
							</SelectTrigger>
							<SelectContent>
								{distributorNames.map((distributor) => (
									<SelectItem key={distributor.id} value={distributor.value}>
										{distributor.label}
									</SelectItem>
								))}
							</SelectContent>
						</Select>
					</div>

					<div className="space-y-2">
						<div className="flex items-center gap-2">
							<Label>Sex</Label>
						</div>
						<Select
							value={state.sex || ""}
							onValueChange={(value) => onChange("sex", value as Sex)}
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

					<div className="space-y-2">
						<div className="flex items-center gap-2">
							<Label>ID Type</Label>
						</div>
						<Select
							value={state.idType || ""}
							onValueChange={(value) => onChange("idType", value as IdType)}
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

					<div className="space-y-2">
						<div className="flex items-center gap-2">
							<Label>Registration Type</Label>
						</div>
						<Select
							value={state.status[0] || ""}
							onValueChange={(value) => onChange("status", value ? [value] : [])}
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
			<div className="flex justify-end">
				<Button variant="outline" onClick={onReset}>
					Clear All Filters
				</Button>
			</div>
		</div>
	);
}
