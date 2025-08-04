import { ColumnDef } from "@tanstack/react-table";
import { Sim } from "@/hooks/useSims";
import { format_date } from "@/utils/date";
import { Smartphone, Calendar, Hash } from "lucide-react";

export const simColumns: ColumnDef<Sim>[] = [
	{
		accessorKey: "id",
		header: "ID",
		cell: ({ row }) => (
			<div className="flex items-center space-x-2">
				<Hash className="h-4 w-4 text-gray-400" />
				<span className="font-mono text-sm">{row.getValue("id")}</span>
			</div>
		),
	},
	{
		accessorKey: "phoneNumber",
		header: "Phone Number",
		cell: ({ row }) => (
			<div className="flex items-center space-x-2">
				<Smartphone className="h-4 w-4 text-primary" />
				<span className="font-medium">{row.getValue("phoneNumber") || "N/A"}</span>
			</div>
		),
	},
	{
		accessorKey: "imsi",
		header: "IMSI",
		cell: ({ row }) => (
			<div className="font-mono text-sm text-gray-600">{row.getValue("imsi") || "N/A"}</div>
		),
	},
	{
		accessorKey: "iccid",
		header: "ICCID",
		cell: ({ row }) => (
			<div className="font-mono text-sm text-gray-600">{row.getValue("iccid") || "N/A"}</div>
		),
	},
	{
		accessorKey: "createdAt",
		header: "Created",
		cell: ({ row }) => {
			const date = new Date(row.getValue("createdAt"));
			return (
				<div className="flex items-center space-x-2 text-sm text-gray-600">
					<Calendar className="h-4 w-4" />
					<span>{format_date(date)}</span>
				</div>
			);
		},
	},
	{
		accessorKey: "updatedAt",
		header: "Updated",
		cell: ({ row }) => {
			const date = new Date(row.getValue("updatedAt"));
			return (
				<div className="flex items-center space-x-2 text-sm text-gray-600">
					<Calendar className="h-4 w-4" />
					<span>{format_date(date)}</span>
				</div>
			);
		},
	},
];
