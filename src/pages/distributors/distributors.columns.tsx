import { ColumnDef } from "@tanstack/react-table";
import { Distributor } from "@/hooks/useDistributors";
import { Link } from "react-router-dom";

export const columns: ColumnDef<Distributor>[] = [
	{
		accessorKey: "firstName",
		header: "Name",
		cell: ({ row }) => {
			const firstName = row.original.firstName;
			const lastName = row.original.lastName;
			return (
				<div className="flex items-center gap-2">
					<Link
						to={`/distributors/${row.original.distributorId}`}
						className="hover:underline text-primary"
					>
						<p className="text-sm font-medium">
							{firstName} {lastName}
						</p>
					</Link>
				</div>
			);
		},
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
			return businessName || "UNSPECIFIED";
		},
	},
	{
		accessorKey: "tinNumber",
		header: "TIN Number",
		cell: ({ row }) => {
			const tinNumber = row.getValue("tinNumber") as string;
			return tinNumber || "UNSPECIFIED";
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
