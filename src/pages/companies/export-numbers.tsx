import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { useCompanies } from "@/hooks/useCompanies";
import { CalendarIcon, ChevronDownIcon, Download, FileSpreadsheet, FileText } from "lucide-react";
import { useState } from "react";
import { DateRange } from "react-day-picker";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { DialogDescription } from "@radix-ui/react-dialog";

interface ExportNumbersProps {
	companyId: number;
	totalNumbers: number;
}

export default function ExportNumbers({ companyId, totalNumbers }: ExportNumbersProps) {
	const [isOpen, setIsOpen] = useState(false);
	const [exportFormat, setExportFormat] = useState<"csv" | "excel" | "pdf">("csv");
	const [statusFilter, setStatusFilter] = useState<string>("all");
	const [numberTypeFilter, setNumberTypeFilter] = useState<string>("all");
	const [dateRange, setDateRange] = useState<DateRange | undefined>();

	const { exportCompanyNumbers, isExportingNumbers } = useCompanies(companyId);

	const handleExport = () => {
		const filters = {
			...(statusFilter !== "all" && { status: statusFilter }),
			...(numberTypeFilter !== "all" && { numberType: numberTypeFilter }),
			...(dateRange?.from &&
				dateRange?.to && {
					dateRange: {
						start: format(dateRange.from, "yyyy-MM-dd"),
						end: format(dateRange.to, "yyyy-MM-dd"),
					},
				}),
		};

		exportCompanyNumbers({
			companyId,
			format: exportFormat,
			filters,
		});

		setIsOpen(false);
	};

	const getExportIcon = (format: string) => {
		switch (format) {
			case "excel":
				return <FileSpreadsheet className="h-4 w-4" />;
			case "pdf":
				return <FileText className="h-4 w-4" />;
			default:
				return <Download className="h-4 w-4" />;
		}
	};

	if (totalNumbers === 0) {
		return null;
	}

	return (
		<>
			{/* Quick Export Dropdown */}
			<DropdownMenu>
				<DropdownMenuTrigger asChild>
					<Button variant="outline" size="sm">
						<Download className="h-4 w-4 mr-2" />
						Export
						<ChevronDownIcon className="h-4 w-4 ml-2" />
					</Button>
				</DropdownMenuTrigger>
				<DropdownMenuContent align="end" className="w-48">
					<DropdownMenuItem
						onClick={() => exportCompanyNumbers({ companyId, format: "csv" })}
						disabled={isExportingNumbers}
					>
						<Download className="h-4 w-4 mr-2" />
						Quick Export (CSV)
					</DropdownMenuItem>
					<DropdownMenuItem onClick={() => setIsOpen(true)}>
						<FileSpreadsheet className="h-4 w-4 mr-2" />
						Advanced Export
					</DropdownMenuItem>
				</DropdownMenuContent>
			</DropdownMenu>

			{/* Advanced Export Dialog */}
			<Dialog open={isOpen} onOpenChange={setIsOpen}>
				<DialogContent className="sm:max-w-md">
					<DialogHeader>
						<DialogTitle className="flex items-center">
							<Download className="h-5 w-5 mr-2" />
							Export Company Numbers
						</DialogTitle>
						<DialogDescription>
							Export {totalNumbers} numbers with custom filters and formatting
							options.
						</DialogDescription>
					</DialogHeader>

					<div className="space-y-6 py-4">
						{/* Export Format */}
						<div className="space-y-3">
							<Label className="text-sm font-medium">Export Format</Label>
							<RadioGroup
								value={exportFormat}
								onValueChange={(value) =>
									setExportFormat(value as "csv" | "excel" | "pdf")
								}
								className="grid grid-cols-3 gap-4"
							>
								<div>
									<RadioGroupItem value="csv" id="csv" className="peer sr-only" />
									<Label
										htmlFor="csv"
										className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
									>
										<Download className="mb-3 h-6 w-6" />
										CSV
									</Label>
								</div>
								<div>
									<RadioGroupItem
										value="excel"
										id="excel"
										className="peer sr-only"
									/>
									<Label
										htmlFor="excel"
										className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
									>
										<FileSpreadsheet className="mb-3 h-6 w-6" />
										Excel
									</Label>
								</div>
								<div>
									<RadioGroupItem value="pdf" id="pdf" className="peer sr-only" />
									<Label
										htmlFor="pdf"
										className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
									>
										<FileText className="mb-3 h-6 w-6" />
										PDF
									</Label>
								</div>
							</RadioGroup>
						</div>

						{/* Filters */}
						<div className="space-y-4">
							<Label className="text-sm font-medium">Filters</Label>

							{/* Status Filter */}
							<div className="space-y-2">
								<Label className="text-xs text-muted-foreground">Status</Label>
								<Select value={statusFilter} onValueChange={setStatusFilter}>
									<SelectTrigger>
										<SelectValue placeholder="All statuses" />
									</SelectTrigger>
									<SelectContent>
										<SelectItem value="all">All Statuses</SelectItem>
										<SelectItem value="active">Active Only</SelectItem>
										<SelectItem value="inactive">Inactive Only</SelectItem>
										<SelectItem value="suspended">Suspended Only</SelectItem>
									</SelectContent>
								</Select>
							</div>

							{/* Number Type Filter */}
							<div className="space-y-2">
								<Label className="text-xs text-muted-foreground">Number Type</Label>
								<Select
									value={numberTypeFilter}
									onValueChange={setNumberTypeFilter}
								>
									<SelectTrigger>
										<SelectValue placeholder="All types" />
									</SelectTrigger>
									<SelectContent>
										<SelectItem value="all">All Types</SelectItem>
										<SelectItem value="mobile">Mobile</SelectItem>
										<SelectItem value="landline">Landline</SelectItem>
										<SelectItem value="toll-free">Toll Free</SelectItem>
									</SelectContent>
								</Select>
							</div>

							{/* Date Range Filter */}
							<div className="space-y-2">
								<Label className="text-xs text-muted-foreground">Date Range</Label>
								<Popover>
									<PopoverTrigger asChild>
										<Button
											variant="outline"
											className={cn(
												"w-full justify-start text-left font-normal",
												!dateRange && "text-muted-foreground"
											)}
										>
											<CalendarIcon className="mr-2 h-4 w-4" />
											{dateRange?.from ? (
												dateRange.to ? (
													<>
														{format(dateRange.from, "LLL dd, y")} -{" "}
														{format(dateRange.to, "LLL dd, y")}
													</>
												) : (
													format(dateRange.from, "LLL dd, y")
												)
											) : (
												"Pick a date range"
											)}
										</Button>
									</PopoverTrigger>
									<PopoverContent className="w-auto p-0" align="start">
										<Calendar
											initialFocus
											mode="range"
											defaultMonth={dateRange?.from}
											selected={dateRange}
											onSelect={setDateRange}
											numberOfMonths={2}
										/>
									</PopoverContent>
								</Popover>
							</div>
						</div>
					</div>

					{/* Export Button */}
					<div className="flex justify-end gap-3">
						<Button
							variant="outline"
							onClick={() => setIsOpen(false)}
							disabled={isExportingNumbers}
						>
							Cancel
						</Button>
						<Button onClick={handleExport} disabled={isExportingNumbers}>
							{isExportingNumbers ? (
								<>
									<div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
									Exporting...
								</>
							) : (
								<>
									{getExportIcon(exportFormat)}
									<span className="ml-2">
										Export {exportFormat.toUpperCase()}
									</span>
								</>
							)}
						</Button>
					</div>
				</DialogContent>
			</Dialog>
		</>
	);
}
