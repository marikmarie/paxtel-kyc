import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { DatePicker } from "@/components/ui/date-picker";
import { Label } from "@/components/ui/label";
import { ID_TYPE_OPTIONS, REGISTRATION_TYPES, SEX_OPTIONS } from "@/utils/filter-utils";
import { FilterState, IdType, Sex } from "@/types/filter";

interface FilterControlsProps {
	state: FilterState;
	onChange: (key: keyof FilterState, value: any) => void;
	agentNames: Array<{ value: string; label: string; id: string }>;
	nationalities: string[];
}

export function FilterControls({
	state,
	onChange,
	agentNames,
	nationalities,
}: FilterControlsProps) {
	const handleDateChange = (key: "fromDate" | "toDate") => (date?: Date) => {
		onChange("date", { ...state.date, [key]: date || null });
	};

	const handleAgentChange = (value: string) => {
		const selectedAgent = agentNames.find((agent) => agent.value === value);
		onChange("agentName", value);
		onChange("agentId", selectedAgent?.id || "");
	};

	return (
		<div className="grid gap-4 md:grid-cols-2">
			<div className="space-y-2">
				<Label>From Date</Label>
				<DatePicker
					date={state.date.fromDate || undefined}
					onSelect={handleDateChange("fromDate")}
				/>
			</div>

			<div className="space-y-2">
				<Label>To Date</Label>
				<DatePicker
					date={state.date.toDate || undefined}
					onSelect={handleDateChange("toDate")}
				/>
			</div>

			<div className="space-y-2">
				<Label>Agent</Label>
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
				<Label>Nationality</Label>
				<Select
					value={state.nationality}
					onValueChange={(value) => onChange("nationality", value)}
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

			<div className="space-y-2">
				<Label>Sex</Label>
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
				<Label>ID Type</Label>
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
				<Label>Registration Type</Label>
				<Select
					value={state.status[0] || ""}
					onValueChange={(value) => onChange("status", [value])}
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
	);
}
