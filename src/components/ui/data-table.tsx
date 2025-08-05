import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import {
	type ColumnDef,
	flexRender,
	getCoreRowModel,
	getPaginationRowModel,
	getSortedRowModel,
	type PaginationState,
	type Row,
	type RowSelectionState,
	type SortingState,
	useReactTable,
} from "@tanstack/react-table";
import { ChevronDown, ChevronUp, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";

interface DataTableProps<TData, TValue> {
	columns: ColumnDef<TData, TValue>[];
	data: TData[];
	isLoading?: boolean;
	enableSelection?: boolean;
	getRowCanExpand?: (row: Row<TData>) => boolean;
	renderSubComponent?: (props: { row: Row<TData> }) => React.ReactNode;
	onSelectedRowsChange?: (rows: TData[]) => void;
}

export function DataTable<TData, TValue>({
	columns,
	data,
	isLoading,
	enableSelection,
	getRowCanExpand,
	renderSubComponent,
}: DataTableProps<TData, TValue>) {
	const [sorting, setSorting] = useState<SortingState>([]);
	const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
	const [{ pageIndex, pageSize }, setPagination] = useState<PaginationState>({
		pageIndex: 0,
		pageSize: 10,
	});
	const [isMobile, setIsMobile] = useState(false);

	// Responsive breakpoint detection
	useEffect(() => {
		const checkMobile = () => {
			setIsMobile(window.innerWidth < 768);
		};

		checkMobile();
		window.addEventListener("resize", checkMobile);
		return () => window.removeEventListener("resize", checkMobile);
	}, []);

	const selectionColumn: ColumnDef<TData>[] = enableSelection
		? [
				{
					id: "select",
					header: ({ table }) => (
						<Checkbox
							checked={table.getIsAllPageRowsSelected()}
							onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
							aria-label="Select all"
						/>
					),
					cell: ({ row }) => (
						<Checkbox
							checked={row.getIsSelected()}
							onCheckedChange={(value) => row.toggleSelected(!!value)}
							aria-label="Select row"
						/>
					),
					enableSorting: false,
				},
		  ]
		: [];

	const pagination = {
		pageIndex,
		pageSize,
	};

	const table = useReactTable({
		data,
		columns: [...selectionColumn, ...columns],
		getCoreRowModel: getCoreRowModel(),
		getPaginationRowModel: getPaginationRowModel(),
		onSortingChange: setSorting,
		getSortedRowModel: getSortedRowModel(),
		onRowSelectionChange: setRowSelection,
		onPaginationChange: setPagination,
		getRowCanExpand,
		state: {
			sorting,
			rowSelection,
			pagination,
		},
		manualPagination: false,
		pageCount: Math.ceil(data.length / pageSize),
	});

	const handlePageSizeChange = (newSize: number) => {
		setPagination((prev) => ({ ...prev, pageSize: newSize }));
	};

	if (isLoading) {
		return (
			<div className="space-y-4">
				<div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
					<Skeleton className="h-8 w-[200px]" />
					<Skeleton className="h-8 w-[100px]" />
				</div>
				<div className="rounded-lg border overflow-hidden">
					<div className="table-responsive">
						<Table className="min-w-full table-mobile-optimized">
							<TableHeader>
								{table.getHeaderGroups().map((headerGroup) => (
									<TableRow key={headerGroup.id}>
										{headerGroup.headers.map(() => (
											<TableHead key={Math.random()}>
												<Skeleton className="h-4 w-[100px]" />
											</TableHead>
										))}
									</TableRow>
								))}
							</TableHeader>
							<TableBody>
								{Array.from({ length: 5 }).map((_, i) => (
									<TableRow key={i}>
										{Array.from({ length: columns.length }).map((_, j) => (
											<TableCell key={j}>
												<Skeleton className="h-4 w-[100px]" />
											</TableCell>
										))}
									</TableRow>
								))}
							</TableBody>
						</Table>
					</div>
				</div>
			</div>
		);
	}

	return (
		<div className="space-y-4">
			{enableSelection && (
				<div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
					<div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
						<span className="text-sm text-muted-foreground">
							{table.getFilteredSelectedRowModel().rows.length} of{" "}
							{table.getFilteredRowModel().rows.length} row(s) selected
						</span>
						<Select
							value={pageSize.toString()}
							onValueChange={(value) => handlePageSizeChange(Number(value))}
						>
							<SelectTrigger className="w-[120px]">
								<SelectValue placeholder="Show" />
							</SelectTrigger>
							<SelectContent>
								{[10, 20, 30, 40, 50].map((size) => (
									<SelectItem key={size} value={size.toString()}>
										Show {size}
									</SelectItem>
								))}
							</SelectContent>
						</Select>
					</div>
				</div>
			)}
			<div className="rounded-lg overflow-hidden">
				<div className="table-responsive table-smooth-scroll">
					<Table className="min-w-full table-mobile-optimized">
						<TableHeader>
							{table.getHeaderGroups().map((headerGroup) => (
								<TableRow key={headerGroup.id}>
									{headerGroup.headers.map((header) => (
										<TableHead
											key={header.id}
											className={cn(
												"whitespace-nowrap",
												// Hide less important columns on mobile
												isMobile &&
													header.id !== "select" &&
													![
														"firstName",
														"name",
														"subscriberMsisdn",
														"msisdn",
														"status",
													].includes(header.id) &&
													"hidden sm:table-cell"
											)}
										>
											{header.isPlaceholder ? null : (
												<div
													className={cn(
														"flex items-center gap-2",
														header.column.getCanSort() &&
															"cursor-pointer select-none"
													)}
													onClick={header.column.getToggleSortingHandler()}
												>
													{flexRender(
														header.column.columnDef.header,
														header.getContext()
													)}
													{{
														asc: <ChevronUp className="h-4 w-4" />,
														desc: <ChevronDown className="h-4 w-4" />,
													}[header.column.getIsSorted() as string] ??
														null}
												</div>
											)}
										</TableHead>
									))}
								</TableRow>
							))}
						</TableHeader>
						<TableBody>
							{table.getRowModel().rows?.length ? (
								table.getRowModel().rows.map((row, index) => (
									<>
										<TableRow key={row.id + index}>
											{row.getVisibleCells().map((cell) => (
												<TableCell
													key={cell.id}
													className={cn(
														"whitespace-nowrap",
														// Hide less important columns on mobile
														isMobile &&
															cell.column.id !== "select" &&
															![
																"firstName",
																"name",
																"subscriberMsisdn",
																"msisdn",
																"status",
															].includes(cell.column.id) &&
															"hidden sm:table-cell"
													)}
												>
													{flexRender(
														cell.column.columnDef.cell,
														cell.getContext()
													)}
												</TableCell>
											))}
										</TableRow>
										{row.getIsExpanded() && (
											<TableRow>
												<TableCell
													colSpan={row.getVisibleCells().length}
													className="p-0"
												>
													<div className="px-4 py-2 bg-muted/50">
														{renderSubComponent?.({ row })}
													</div>
												</TableCell>
											</TableRow>
										)}
									</>
								))
							) : (
								<TableRow>
									<TableCell
										colSpan={columns.length}
										className="h-24 text-center"
									>
										No results.
									</TableCell>
								</TableRow>
							)}
						</TableBody>
					</Table>
				</div>
			</div>

			{/* Responsive pagination */}
			<div className="p-2 flex flex-col sm:flex-row items-center justify-between gap-4">
				<div className="text-sm text-muted-foreground text-center sm:text-left">
					Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}
				</div>

				{/* Mobile pagination */}
				<div className="flex items-center space-x-2 sm:hidden">
					<Button
						variant="outline"
						size="sm"
						onClick={() => table.previousPage()}
						disabled={!table.getCanPreviousPage()}
						className="p-2"
					>
						<ChevronLeft className="h-4 w-4" />
					</Button>
					<span className="text-sm font-medium">
						{table.getState().pagination.pageIndex + 1} / {table.getPageCount()}
					</span>
					<Button
						variant="outline"
						size="sm"
						onClick={() => table.nextPage()}
						disabled={!table.getCanNextPage()}
						className="p-2"
					>
						<ChevronRight className="h-4 w-4" />
					</Button>
				</div>

				{/* Desktop pagination */}
				<div className="hidden sm:flex items-center space-x-2">
					<Button
						variant="outline"
						size="sm"
						onClick={() => table.previousPage()}
						disabled={!table.getCanPreviousPage()}
					>
						Previous
					</Button>
					<Button
						variant="outline"
						size="sm"
						onClick={() => table.nextPage()}
						disabled={!table.getCanNextPage()}
					>
						Next
					</Button>
				</div>
			</div>
		</div>
	);
}
