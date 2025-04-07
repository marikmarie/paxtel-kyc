import { Badge } from "@/components/ui/badge";
import { SalesAgentsData } from "@/hooks/types";
import { cn } from "@/lib/utils";
import { ColumnDef } from "@tanstack/react-table";
import { Link } from "react-router-dom";

export const agentsColumns: ColumnDef<SalesAgentsData>[] = [
	{
		accessorKey: "firstName",
		header: "First Name",
		cell: ({ row }) => (
			<Link to={`/agents/${row.original.id}`} className="text-primary hover:underline">
				{row.getValue("firstName")}
			</Link>
		),
	},
	{
		accessorKey: "lastName",
		header: "Last Name",
		cell: ({ row }) => (
			<Link to={`/agents/${row.original.id}`} className="text-primary hover:underline">
				{row.getValue("lastName")}
			</Link>
		),
	},
	{
		accessorKey: "msisdn",
		header: "MSISDN",
		cell: ({ row }) => row.getValue("msisdn"),
	},
	{
		accessorKey: "emailAddress",
		header: "Email",
		cell: ({ row }) => row.getValue("emailAddress"),
	},
	{
		accessorKey: "role",
		header: "Role",
		cell: ({ row }) => row.getValue("role"),
	},
	{
		accessorKey: "status",
		header: "Status",
		cell: ({ row }) => (
			<Badge variant="secondary" className={cn("font-normal")}>
				{row.getValue("status")}
			</Badge>
		),
	},
];
