import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { changeCase } from "@/utils/change-case";
import { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";
import { Eye } from "lucide-react";
import { Link } from "react-router-dom";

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
		cell: ({ row }) => (
			<Badge variant={row.original.status === "ACTIVE" ? "default" : "destructive"}>
				{changeCase(row.original.status, "split")}
			</Badge>
		),
	},
	{
		accessorKey: "createdAt",
		header: "Created On",
		cell: ({ row }) => {
			const date = row.getValue("createdAt") as string;
			return format(new Date(date), "MMM d, yyyy");
		},
	},
	{
		id: "actions",
		cell: ({ row }) => {
			const admin = row.original;
			return (
				<Button asChild variant="ghost" size="sm">
					<Link to={`/admins/${admin.id}`}>
						<Eye className="h-4 w-4" />
						<span className="sr-only">View details</span>
					</Link>
				</Button>
			);
		},
	},
];
