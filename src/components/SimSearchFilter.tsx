import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SimFilterState } from "@/types/filter";
import { X, Search, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";

interface SimSearchFilterProps {
	state: SimFilterState;
	onChange: (key: keyof SimFilterState, value: any) => void;
	onReset: () => void;
}

export function SimSearchFilter({ state, onChange, onReset }: SimSearchFilterProps) {
	const [isTyping, setIsTyping] = useState(false);
	const [typingTimeout, setTypingTimeout] = useState<NodeJS.Timeout | null>(null);

	// Track typing state for search fields
	const handleSearchChange = (key: keyof SimFilterState, value: any) => {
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

	const activeFilterCount =
		(state.searchId ? 1 : 0) +
		(state.searchIccid ? 1 : 0) +
		(state.searchImsi ? 1 : 0) +
		(state.searchMsisdn ? 1 : 0);

	return (
		<div className="space-y-4 w-full bg-white border border-gray-200 rounded-lg shadow-sm p-4 flex flex-col gap-4">
			{activeFilterCount > 0 && (
				<div className="flex flex-wrap gap-2">
					{state.searchId && (
						<Badge className="text-white flex items-center gap-1">
							ID: {state.searchId}
							<X
								className="h-3 w-3 cursor-pointer"
								onClick={() => onChange("searchId", undefined)}
							/>
						</Badge>
					)}
					{state.searchIccid && (
						<Badge className="text-white flex items-center gap-1">
							ICCID: {state.searchIccid}
							<X
								className="h-3 w-3 cursor-pointer"
								onClick={() => onChange("searchIccid", "")}
							/>
						</Badge>
					)}
					{state.searchImsi && (
						<Badge className="text-white flex items-center gap-1">
							IMSI: {state.searchImsi}
							<X
								className="h-3 w-3 cursor-pointer"
								onClick={() => onChange("searchImsi", "")}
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
					<h3 className="text-sm font-medium text-gray-700">Search SIMs</h3>
					{(state.searchId ||
						state.searchIccid ||
						state.searchImsi ||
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
				<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
					<div className="space-y-2">
						<Label>SIM ID</Label>
						<Input
							type="number"
							placeholder="Enter SIM ID"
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
						<Label>ICCID</Label>
						<Input
							placeholder="Enter ICCID"
							value={state.searchIccid}
							onChange={(e) => handleSearchChange("searchIccid", e.target.value)}
						/>
					</div>

					<div className="space-y-2">
						<Label>IMSI</Label>
						<Input
							placeholder="Enter IMSI"
							value={state.searchImsi}
							onChange={(e) => handleSearchChange("searchImsi", e.target.value)}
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

			<div className="flex justify-end">
				<Button variant="outline" onClick={onReset}>
					Clear All Filters
				</Button>
			</div>
		</div>
	);
}
