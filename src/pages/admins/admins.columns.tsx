import { changeCase } from "@/utils/change-case";
import { ColumnDef } from "@tanstack/react-table";

export const columns: ColumnDef<any>[] = [
	{
		accessorKey: "firstName",
		header: "First Name",
	},
	{
		accessorKey: "lastName",
		header: "Last Name",
	},
	{
		accessorKey: "msisdn",
		header: "Phone Number",
	},
	{
		accessorKey: "emailAddress",
		header: "Email Address",
	},
	{
		accessorKey: "role",
		header: "Role",
		cell: ({ row }) => changeCase(row.original.role, "upper"),
	},
	{
		accessorKey: "status",
		header: "Status",
		cell: ({ row }) => <>{changeCase(row.original.status, "upper")}</>,
	},
];
