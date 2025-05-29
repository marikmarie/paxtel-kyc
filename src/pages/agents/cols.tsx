import { changeCase } from "@/utils/change-case";
import { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";
import { Link } from "react-router-dom";

export const subscriberColumns: ColumnDef<any>[] = [
	{
		accessorKey: "subscriberMsisdn",
		header: "Phone Number",
		cell: ({ row }) => {
			console.log(row.original);
			return (
				<Link
					to={`/subscribers/${row.original.id}`}
					className="text-primary hover:underline"
				>
					{row.original.subscriberMsisdn}
				</Link>
			);
		},
	},
	{
		accessorKey: "nationality",
		header: "Nationality",
		cell: ({ row }) => changeCase(row.original.nationality, "upper"),
	},
	{
		accessorKey: "agentFirstName",
		header: "Agent",
		cell: ({ row }) => {
			return (
				<>
					{row.original.agentFirstName} {row.original.agentLastName}
				</>
			);
		},
	},
	{
		accessorKey: "idType",
		header: "ID Type",
		cell: ({ row }) => changeCase(row.original.idType, "upper"),
	},
	{
		accessorKey: "status",
		header: "Status",
		cell: ({ row }) => changeCase(row.original.status, "split"),
	},
	{
		accessorKey: "createdAt",
		header: "Registered On",
		cell: ({ row }) => {
			const date = row.getValue("createdAt") as string;
			return format(new Date(date), "MMM d, yyyy");
		},
	},
];

export const handlerSubscriberColumns: ColumnDef<any>[] = [
	{
		accessorKey: "id",
		header: "ID",
	},
	{
		accessorKey: "msisdn",
		header: "MSISDN",
	},
	{
		accessorKey: "surname",
		header: "Surname",
	},
	{
		accessorKey: "givenName",
		header: "GivenName",
	},
	{
		accessorKey: "idNumber",
		header: "IDNumber",
	},
	{
		accessorKey: "createdAt",
		header: "Created At",
	},
	{
		accessorKey: "updatedAt",
		header: "Updated At",
	},
];
