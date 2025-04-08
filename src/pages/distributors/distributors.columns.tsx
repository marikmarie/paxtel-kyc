import { ColumnDef } from "@tanstack/react-table";
import { Distributor } from "@/hooks/useDistributors";
import { Link } from "react-router-dom";

export const columns: ColumnDef<Distributor>[] = [
	{
		accessorKey: "distributorId",
		header: "Distributor ID",
	},
	{
		accessorKey: "firstName",
		header: "First Name",
		cell: ({ row }) => {
			const firstName = row.getValue("firstName") as string;
			return (
				<div className="flex items-center gap-2">
					<Link
						to={`/distributors/${row.original.distributorId}`}
						className="hover:underline text-primary"
					>
						<p className="text-sm font-medium">{firstName}</p>
					</Link>
				</div>
			);
		},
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
		header: "Email",
	},
	{
		accessorKey: "businessName",
		header: "Business Name",
		cell: ({ row }) => {
			const businessName = row.getValue("businessName") as string;
			return businessName || "-";
		},
	},
	{
		accessorKey: "idNumber",
		header: "ID Number",
	},
	{
		accessorKey: "createdAt",
		header: "Created At",
		cell: ({ row }) => {
			const date = new Date(row.getValue("createdAt"));
			return date.toLocaleDateString();
		},
	},
];
