import { Badge } from "@/components/ui/badge";
import { SalesAgentsData } from "@/hooks/types";
import { ColumnDef } from "@tanstack/react-table";
import { Link } from "react-router-dom";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { changeCase } from "@/utils/change-case";
import { format_date } from "@/utils/date";

export const agentsColumns: ColumnDef<SalesAgentsData>[] = [
	{
		accessorKey: "firstName",
		header: "Agent",
		cell: ({ row }) => {
			const firstName = row.original.firstName || "";
			const lastName = row.original.lastName || "";
			const fullName = `${firstName} ${lastName}`.trim();
			const initials = (firstName[0] || "") + (lastName[0] || "");

			return (
				<div className="flex items-center space-x-3 hover:text-primary transition-colors duration-200">
					<Avatar className="h-8 w-8">
						<AvatarFallback>{initials.toUpperCase() || "NA"}</AvatarFallback>
					</Avatar>
					<Link to={`/agents/${row.original.id}`} className="hover:underline">
						<span className="text-sm font-medium">{fullName || "N/A"}</span>
					</Link>
				</div>
			);
		},
	},
	{
		accessorKey: "msisdn",
		header: "Phone Number",
		cell: ({ row }) => (
			<div className="text-sm text-muted-foreground">{row.getValue("msisdn") || "N/A"}</div>
		),
	},
	{
		accessorKey: "emailAddress",
		header: "Email",
		cell: ({ row }) => (
			<div className="text-sm text-muted-foreground">
				{row.getValue("emailAddress") || "N/A"}
			</div>
		),
	},
	{
		accessorKey: "businessName",
		header: "Business Name",
		cell: ({ row }) => <div className="text-sm">{row.getValue("businessName") || "N/A"}</div>,
	},
	{
		accessorKey: "role",
		header: "Role",
		cell: ({ row }) => {
			const role = row.getValue("role") as string;
			return <div className="text-sm uppercase">{role?.toUpperCase() || "N/A"}</div>;
		},
	},
	{
		accessorKey: "status",
		header: "Status",
		cell: ({ row }) => {
			const status = row.getValue("status") as string;
			return (
				<Badge variant="outline" className="capitalize">
					{changeCase(status || "N/A", "capitalize")}
				</Badge>
			);
		},
	},
	{
		accessorKey: "createdAt",
		header: "Created",
		cell: ({ row }) => {
			const created = format_date(row.getValue("createdAt"), true);
			return <div className="text-sm text-muted-foreground">{created || "N/A"}</div>;
		},
	},
];
