import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DatePicker } from "@/components/ui/date-picker";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { FilterState, IdType, Sex } from "@/types/filter";
import { ID_TYPE_OPTIONS, REGISTRATION_TYPES, SEX_OPTIONS } from "@/utils/filter-utils";
import { Building, Calendar, Filter, Loader2, Search, User, X } from "lucide-react";
import { useEffect, useState } from "react";

interface FilterControlsProps {
	state: FilterState;
	onChange: (key: keyof FilterState, value: any) => void;
	agentNames: Array<{ value: string; label: string; id: string }>;
	distributorNames: Array<{ value: string; label: string; distributorId: string }>;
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
		onChange("distributorId", selectedDistributor?.distributorId || "");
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
		<div className="space-y-6 w-full bg-gradient-to-r from-primary/5 to-secondary/5 border border-primary/10 rounded-xl shadow-lg p-6 transition-all duration-300 hover:shadow-xl">
			{/* Active Filters Section */}
			{activeFilterCount > 0 && (
				<div className="animate-in slide-in-from-top-2 duration-300">
					<div className="flex items-center gap-2 mb-3">
						<Filter className="h-4 w-4 text-primary" />
						<span className="text-sm font-medium text-slate-700">
							Active Filters ({activeFilterCount})
						</span>
					</div>
					<div className="flex flex-wrap gap-2">
						{state.date.fromDate && (
							<Badge className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/20 transition-colors duration-200 flex items-center gap-1 group">
								<Calendar className="h-3 w-3" />
								From: {state.date.fromDate.toLocaleDateString()}
								<X
									className="h-3 w-3 cursor-pointer opacity-60 hover:opacity-100 group-hover:text-red-600 transition-all duration-200"
									onClick={() => handleDateChange("fromDate")(undefined)}
								/>
							</Badge>
						)}
						{state.date.toDate && (
							<Badge className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/20 transition-colors duration-200 flex items-center gap-1 group">
								<Calendar className="h-3 w-3" />
								To: {state.date.toDate.toLocaleDateString()}
								<X
									className="h-3 w-3 cursor-pointer opacity-60 hover:opacity-100 group-hover:text-red-600 transition-all duration-200"
									onClick={() => handleDateChange("toDate")(undefined)}
								/>
							</Badge>
						)}
						{state.agentName && (
							<Badge className="bg-secondary/10 text-secondary border-secondary/20 hover:bg-secondary/20 transition-colors duration-200 flex items-center gap-1 group">
								<User className="h-3 w-3" />
								Agent: {state.agentName}
								<X
									className="h-3 w-3 cursor-pointer opacity-60 hover:opacity-100 group-hover:text-red-600 transition-all duration-200"
									onClick={() => {
										onChange("agentName", "");
										onChange("agentId", "");
									}}
								/>
							</Badge>
						)}
						{state.nationality && (
							<Badge className="bg-primary/15 text-primary/90 border-primary/25 hover:bg-primary/25 transition-colors duration-200 flex items-center gap-1 group">
								Nationality: {state.nationality}
								<X
									className="h-3 w-3 cursor-pointer opacity-60 hover:opacity-100 group-hover:text-red-600 transition-all duration-200"
									onClick={() => onChange("nationality", "")}
								/>
							</Badge>
						)}
						{state.sex && (
							<Badge className="bg-secondary/15 text-secondary/90 border-secondary/25 hover:bg-secondary/25 transition-colors duration-200 flex items-center gap-1 group">
								Sex: {state.sex === "F" ? "Female" : "Male"}
								<X
									className="h-3 w-3 cursor-pointer opacity-60 hover:opacity-100 group-hover:text-red-600 transition-all duration-200"
									onClick={() => onChange("sex", null)}
								/>
							</Badge>
						)}
						{state.idType && (
							<Badge className="bg-primary/20 text-primary/80 border-primary/30 hover:bg-primary/30 transition-colors duration-200 flex items-center gap-1 group">
								ID Type: {state.idType}
								<X
									className="h-3 w-3 cursor-pointer opacity-60 hover:opacity-100 group-hover:text-red-600 transition-all duration-200"
									onClick={() => onChange("idType", null)}
								/>
							</Badge>
						)}
						{state.status.length > 0 && (
							<Badge className="bg-secondary/20 text-secondary/80 border-secondary/30 hover:bg-secondary/30 transition-colors duration-200 flex items-center gap-1 group">
								Type: {state.status[0]}
								<X
									className="h-3 w-3 cursor-pointer opacity-60 hover:opacity-100 group-hover:text-red-600 transition-all duration-200"
									onClick={() => onChange("status", [])}
								/>
							</Badge>
						)}
						{state.searchId && (
							<Badge className="bg-primary/25 text-primary/70 border-primary/35 hover:bg-primary/35 transition-colors duration-200 flex items-center gap-1 group">
								ID: {state.searchId}
								<X
									className="h-3 w-3 cursor-pointer opacity-60 hover:opacity-100 group-hover:text-red-600 transition-all duration-200"
									onClick={() => onChange("searchId", undefined)}
								/>
							</Badge>
						)}
						{state.searchSurname && (
							<Badge className="bg-secondary/25 text-secondary/70 border-secondary/35 hover:bg-secondary/35 transition-colors duration-200 flex items-center gap-1 group">
								Surname: {state.searchSurname}
								<X
									className="h-3 w-3 cursor-pointer opacity-60 hover:opacity-100 group-hover:text-red-600 transition-all duration-200"
									onClick={() => onChange("searchSurname", "")}
								/>
							</Badge>
						)}
						{state.searchGivenName && (
							<Badge className="bg-primary/30 text-primary/60 border-primary/40 hover:bg-primary/40 transition-colors duration-200 flex items-center gap-1 group">
								Given Name: {state.searchGivenName}
								<X
									className="h-3 w-3 cursor-pointer opacity-60 hover:opacity-100 group-hover:text-red-600 transition-all duration-200"
									onClick={() => onChange("searchGivenName", "")}
								/>
							</Badge>
						)}
						{state.searchIdNumber && (
							<Badge className="bg-secondary/30 text-secondary/60 border-secondary/40 hover:bg-secondary/40 transition-colors duration-200 flex items-center gap-1 group">
								ID Number: {state.searchIdNumber}
								<X
									className="h-3 w-3 cursor-pointer opacity-60 hover:opacity-100 group-hover:text-red-600 transition-all duration-200"
									onClick={() => onChange("searchIdNumber", "")}
								/>
							</Badge>
						)}
						{state.searchMsisdn && (
							<Badge className="bg-primary/35 text-primary/50 border-primary/45 hover:bg-primary/45 transition-colors duration-200 flex items-center gap-1 group">
								MSISDN: {state.searchMsisdn}
								<X
									className="h-3 w-3 cursor-pointer opacity-60 hover:opacity-100 group-hover:text-red-600 transition-all duration-200"
									onClick={() => onChange("searchMsisdn", "")}
								/>
							</Badge>
						)}
					</div>
				</div>
			)}

			{/* Search Section */}
			<div className="bg-white rounded-lg border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow duration-300">
				<div className="flex items-center gap-3 mb-4">
					<div className="p-2 bg-primary/10 rounded-lg">
						<Search className="h-5 w-5 text-primary" />
					</div>
					<div className="flex-1">
						<h3 className="text-lg font-semibold text-slate-800">Search Subscribers</h3>
						<p className="text-sm text-slate-500">
							Find specific subscribers using various criteria
						</p>
					</div>
					{(state.searchId ||
						state.searchSurname ||
						state.searchGivenName ||
						state.searchIdNumber ||
						state.searchMsisdn) && (
						<Badge
							variant="secondary"
							className="bg-secondary/10 text-secondary border-secondary/20 animate-pulse"
						>
							Search Active
						</Badge>
					)}
					{isTyping && (
						<Badge
							variant="outline"
							className="border-primary/20 text-primary flex items-center gap-1 animate-in slide-in-from-right-2"
						>
							<Loader2 className="h-3 w-3 animate-spin" />
							Typing...
						</Badge>
					)}
				</div>
				<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
					<div className="space-y-2 group">
						<Label className="text-sm font-medium text-slate-700 group-hover:text-primary transition-colors duration-200">
							Subscriber ID
						</Label>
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
							className="border-slate-200 focus:border-primary focus:ring-primary/20 transition-all duration-200 hover:border-slate-300"
						/>
					</div>

					<div className="space-y-2 group">
						<Label className="text-sm font-medium text-slate-700 group-hover:text-primary transition-colors duration-200">
							Surname
						</Label>
						<Input
							placeholder="Enter surname"
							value={state.searchSurname}
							onChange={(e) => handleSearchChange("searchSurname", e.target.value)}
							className="border-slate-200 focus:border-primary focus:ring-primary/20 transition-all duration-200 hover:border-slate-300"
						/>
					</div>

					<div className="space-y-2 group">
						<Label className="text-sm font-medium text-slate-700 group-hover:text-primary transition-colors duration-200">
							Given Name
						</Label>
						<Input
							placeholder="Enter given name"
							value={state.searchGivenName}
							onChange={(e) => handleSearchChange("searchGivenName", e.target.value)}
							className="border-slate-200 focus:border-primary focus:ring-primary/20 transition-all duration-200 hover:border-slate-300"
						/>
					</div>

					<div className="space-y-2 group">
						<Label className="text-sm font-medium text-slate-700 group-hover:text-primary transition-colors duration-200">
							ID Number
						</Label>
						<Input
							placeholder="Enter ID number"
							value={state.searchIdNumber}
							onChange={(e) => handleSearchChange("searchIdNumber", e.target.value)}
							className="border-slate-200 focus:border-primary focus:ring-primary/20 transition-all duration-200 hover:border-slate-300"
						/>
					</div>

					<div className="space-y-2 group">
						<Label className="text-sm font-medium text-slate-700 group-hover:text-primary transition-colors duration-200">
							MSISDN
						</Label>
						<Input
							placeholder="Enter MSISDN"
							value={state.searchMsisdn}
							onChange={(e) => handleSearchChange("searchMsisdn", e.target.value)}
							className="border-slate-200 focus:border-primary focus:ring-primary/20 transition-all duration-200 hover:border-slate-300"
						/>
					</div>
				</div>
			</div>

			{/* Filter Section */}
			<div className="bg-white rounded-lg border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow duration-300">
				<div className="flex items-center gap-3 mb-4">
					<div className="p-2 bg-slate-50 rounded-lg">
						<Filter className="h-5 w-5 text-slate-600" />
					</div>
					<div>
						<h3 className="text-lg font-semibold text-slate-800">Filter Options</h3>
						<p className="text-sm text-slate-500">
							Narrow down your results with filters
						</p>
					</div>
				</div>
				<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
					<div className="space-y-2 group">
						<div className="flex items-center gap-2">
							<Calendar className="h-4 w-4 text-slate-500 group-hover:text-primary transition-colors duration-200" />
							<Label className="text-sm font-medium text-slate-700 group-hover:text-primary transition-colors duration-200">
								From Date
							</Label>
						</div>
						<div className="transition-transform duration-200 hover:scale-[1.02]">
							<DatePicker
								date={state.date.fromDate || undefined}
								onSelect={handleDateChange("fromDate")}
							/>
						</div>
					</div>

					<div className="space-y-2 group">
						<div className="flex items-center gap-2">
							<Calendar className="h-4 w-4 text-slate-500 group-hover:text-primary transition-colors duration-200" />
							<Label className="text-sm font-medium text-slate-700 group-hover:text-primary transition-colors duration-200">
								To Date
							</Label>
						</div>
						<div className="transition-transform duration-200 hover:scale-[1.02]">
							<DatePicker
								date={state.date.toDate || undefined}
								onSelect={handleDateChange("toDate")}
							/>
						</div>
					</div>

					<div className="space-y-2 group">
						<div className="flex items-center gap-2">
							<User className="h-4 w-4 text-slate-500 group-hover:text-secondary transition-colors duration-200" />
							<Label className="text-sm font-medium text-slate-700 group-hover:text-secondary transition-colors duration-200">
								Agent
							</Label>
						</div>
						<div className="transition-transform duration-200 hover:scale-[1.02]">
							<Select value={state.agentName} onValueChange={handleAgentChange}>
								<SelectTrigger className="border-slate-200 hover:border-slate-300 focus:border-secondary transition-colors duration-200">
									<SelectValue placeholder="Select agent" />
								</SelectTrigger>
								<SelectContent>
									{agentNames.map((agent) => (
										<SelectItem
											key={agent.id}
											value={agent.value}
											className="hover:bg-secondary/10"
										>
											{agent.label}
										</SelectItem>
									))}
								</SelectContent>
							</Select>
						</div>
					</div>

					<div className="space-y-2 group">
						<div className="flex items-center gap-2">
							<Building className="h-4 w-4 text-slate-500 group-hover:text-primary/80 transition-colors duration-200" />
							<Label className="text-sm font-medium text-slate-700 group-hover:text-primary/80 transition-colors duration-200">
								Distributor
							</Label>
						</div>
						<div className="transition-transform duration-200 hover:scale-[1.02]">
							<Select
								value={state.distributorName}
								onValueChange={handleDistributorChange}
							>
								<SelectTrigger className="border-slate-200 hover:border-slate-300 focus:border-primary/80 transition-colors duration-200">
									<SelectValue placeholder="Select distributor" />
								</SelectTrigger>
								<SelectContent>
									{distributorNames.map((distributor) => (
										<SelectItem
											key={distributor.distributorId}
											value={distributor.value}
											className="hover:bg-primary/10"
										>
											{distributor.label}
										</SelectItem>
									))}
								</SelectContent>
							</Select>
						</div>
					</div>

					<div className="space-y-2 group">
						<Label className="text-sm font-medium text-slate-700 group-hover:text-secondary/80 transition-colors duration-200">
							Sex
						</Label>
						<div className="transition-transform duration-200 hover:scale-[1.02]">
							<Select
								value={state.sex || ""}
								onValueChange={(value) => onChange("sex", value as Sex)}
							>
								<SelectTrigger className="border-slate-200 hover:border-slate-300 focus:border-secondary/80 transition-colors duration-200">
									<SelectValue placeholder="Select sex" />
								</SelectTrigger>
								<SelectContent>
									{SEX_OPTIONS.map((option) => (
										<SelectItem
											key={option.value}
											value={option.value}
											className="hover:bg-secondary/10"
										>
											{option.label}
										</SelectItem>
									))}
								</SelectContent>
							</Select>
						</div>
					</div>

					<div className="space-y-2 group">
						<Label className="text-sm font-medium text-slate-700 group-hover:text-primary/70 transition-colors duration-200">
							ID Type
						</Label>
						<div className="transition-transform duration-200 hover:scale-[1.02]">
							<Select
								value={state.idType || ""}
								onValueChange={(value) => onChange("idType", value as IdType)}
							>
								<SelectTrigger className="border-slate-200 hover:border-slate-300 focus:border-primary/70 transition-colors duration-200">
									<SelectValue placeholder="Select ID type" />
								</SelectTrigger>
								<SelectContent>
									{ID_TYPE_OPTIONS.map((option) => (
										<SelectItem
											key={option.value}
											value={option.value}
											className="hover:bg-primary/10"
										>
											{option.label}
										</SelectItem>
									))}
								</SelectContent>
							</Select>
						</div>
					</div>

					<div className="space-y-2 group">
						<Label className="text-sm font-medium text-slate-700 group-hover:text-secondary/70 transition-colors duration-200">
							Registration Type
						</Label>
						<div className="transition-transform duration-200 hover:scale-[1.02]">
							<Select
								value={state.status[0] || ""}
								onValueChange={(value) => onChange("status", value ? [value] : [])}
							>
								<SelectTrigger className="border-slate-200 hover:border-slate-300 focus:border-secondary/70 transition-colors duration-200">
									<SelectValue placeholder="Select registration type" />
								</SelectTrigger>
								<SelectContent>
									{REGISTRATION_TYPES.map((type) => (
										<SelectItem
											key={type}
											value={type}
											className="hover:bg-secondary/10"
										>
											{type}
										</SelectItem>
									))}
								</SelectContent>
							</Select>
						</div>
					</div>
				</div>
			</div>

			{/* Clear Filters Button */}
			<div className="flex justify-end pt-2">
				<Button
					variant="outline"
					onClick={onReset}
					className="border-slate-300 text-slate-700 hover:bg-red-50 hover:border-red-300 hover:text-red-700 transition-all duration-200 transform  active:scale-95"
				>
					<X className="h-4 w-4 mr-2" />
					Clear All Filters
				</Button>
			</div>
		</div>
	);
}
