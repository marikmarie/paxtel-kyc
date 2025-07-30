import { Badge } from "@/components/ui/badge";
import { DatePicker } from "@/components/ui/date-picker";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { FilterState, IdType, Sex } from "@/types/filter";
import { ID_TYPE_OPTIONS, REGISTRATION_TYPES, SEX_OPTIONS } from "@/utils/filter-utils";
import { X } from "lucide-react";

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
		(state.status.length > 0 ? 1 : 0);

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
				</div>
			)}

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
					<Select value={state.distributorName} onValueChange={handleDistributorChange}>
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
			<div className="flex justify-end">
				<Button variant="outline" onClick={onReset}>
					Clear All Filters
				</Button>
			</div>
		</div>
	);
}
