import { ColumnDef } from "@tanstack/react-table";
import { Sim } from "@/hooks/useSims";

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
		accessorKey: "created_at",
		header: "Created",
		cell: ({ row }) => {
			const date = new Date(row.getValue("created_at"));
			return <span>{date.toLocaleDateString()}</span>;
		},
	},
	{
		accessorKey: "updated_at",
		header: "Updated",
		cell: ({ row }) => {
			const date = new Date(row.getValue("updated_at"));
			return <span>{date.toLocaleDateString()}</span>;
		},
	},
];
