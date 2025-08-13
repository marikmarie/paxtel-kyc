import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Distributor } from "@/hooks/useDistributors";
import { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";
import { Building2, Calendar, Hash, Mail, Phone } from "lucide-react";
import { Link } from "react-router-dom";

export const columns: ColumnDef<Distributor>[] = [
	{
		accessorKey: "businessName",
		header: "Distributor",
		cell: ({ row }) => {
			const businessName = row.getValue("businessName") as string;
			return (
				<div className="flex items-center space-x-2 text-sm">
					<Building2 className="h-4 w-4 text-gray-400" />
					<span>{businessName || "N/A"}</span>
				</div>
			);
		},
	},
	{
		accessorKey: "firstName",
		header: "Contact Name for the Business",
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
					<Link
						to={`/distributors/${row.original.distributorId}`}
						className="hover:underline"
					>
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
			<div className="flex items-center space-x-2 text-sm text-muted-foreground">
				<Phone className="h-4 w-4 text-primary" />
				<span>{row.original.msisdn || "N/A"}</span>
			</div>
		),
	},
	{
		accessorKey: "emailAddress",
		header: "Email Address",
		cell: ({ row }) => (
			<div className="flex items-center space-x-2 text-sm text-muted-foreground">
				<Mail className="h-4 w-4 text-primary" />
				<span>{row.original.emailAddress || "N/A"}</span>
			</div>
		),
	},
	{
		accessorKey: "tinNumber",
		header: "TIN Number",
		cell: ({ row }) => {
			const tinNumber = row.getValue("tinNumber") as string;
			return (
				<div className="font-mono text-sm text-muted-foreground">{tinNumber || "N/A"}</div>
			);
		},
	},
	{
		accessorKey: "idNumber",
		header: "ID Number",
		cell: ({ row }) => (
			<div className="flex items-center space-x-2 text-sm text-muted-foreground">
				<Hash className="h-4 w-4 text-gray-400" />
				<span>{row.original.idNumber || "N/A"}</span>
			</div>
		),
	},
	{
		accessorKey: "createdAt",
		header: "Created",
		cell: ({ row }) => {
			const created = row.getValue("createdAt") as string;
			return (
				<div className="flex items-center space-x-2 text-sm text-muted-foreground">
					<Calendar className="h-4 w-4" />
					<span>{created ? format(new Date(created), "MMM d, yyyy") : "N/A"}</span>
				</div>
			);
		},
	},
];
