import { ColumnDef } from "@tanstack/react-table";
import { Admin } from "@/hooks/useAdmins";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Eye } from "lucide-react";

export const columns: ColumnDef<Admin>[] = [
	{
		accessorKey: "firstName",
		header: "First Name",
		cell: ({ row }) => <span className="font-medium">{row.getValue("firstName")}</span>,
	},
	{
		accessorKey: "lastName",
		header: "Last Name",
		cell: ({ row }) => <span className="font-medium">{row.getValue("lastName")}</span>,
	},
	{
		accessorKey: "emailAddress",
		header: "Email",
		cell: ({ row }) => row.getValue("emailAddress"),
	},
	{
		accessorKey: "msisdn",
		header: "Phone Number",
		cell: ({ row }) => row.getValue("msisdn"),
	},
	{
		accessorKey: "status",
		header: "Status",
		cell: ({ row }) => {
			const status = row.getValue("status") as string;
			return (
				<Badge
					variant="outline"
					className={
						status === "ACTIVE"
							? "bg-green-50 border-green-200 text-green-700"
							: "bg-red-50 border-red-200 text-red-700"
					}
				>
					{status}
				</Badge>
			);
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
