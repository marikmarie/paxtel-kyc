import { ColumnDef } from "@tanstack/react-table";
import { Sim } from "@/hooks/useSims";
import { format_date } from "@/utils/date";

export const simColumns: ColumnDef<Sim>[] = [
	{
		accessorKey: "id",
		header: "ID",
	},
	{
		accessorKey: "phoneNumber",
		header: "Phone Number",
	},
	{
		accessorKey: "imsi",
		header: "IMSI",
	},
	{
		accessorKey: "iccid",
		header: "ICCID",
	},
	{
		accessorKey: "createdAt",
		header: "Created",
		cell: ({ row }) => {
			const date = new Date(row.getValue("createdAt"));
			return <span>{format_date(date)}</span>;
		},
	},
	{
		accessorKey: "updatedAt",
		header: "Updated",
		cell: ({ row }) => {
			const date = new Date(row.getValue("updatedAt"));
			return <span>{format_date(date)}</span>;
		},
	},
];
