import { Badge } from "@/components/ui/badge";
import { SalesAgentsData } from "@/hooks/types";
import { cn } from "@/lib/utils";
import { ColumnDef } from "@tanstack/react-table";
import { Link } from "react-router-dom";

export const agentsColumns: ColumnDef<SalesAgentsData>[] = [
	{
		accessorKey: "firstName",
		header: "Agent Name",
		cell: ({ row }) => {
			const name = row.original.firstName
				? row.original.firstName + " " + row.original.lastName
				: row.original.lastName
				? row.original.lastName
				: row.original.msisdn;

			return (
				<Link to={`/agents/${row.original.id}`} className="text-primary hover:underline">
					{name}
				</Link>
			);
		},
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
			<Badge variant="secondary" className={cn("font-normal bg-secondary text-white")}>
				{row.getValue("status")}
			</Badge>
		),
	},
];
