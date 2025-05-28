import { SubscriberDataDto } from "@/hooks/types";
import { changeCase } from "@/utils/change-case";
import { format_date } from "@/utils/date";
import { ColumnDef } from "@tanstack/react-table";
import { Link } from "react-router-dom";

export const subscriberColumns: ColumnDef<SubscriberDataDto>[] = [
	{
		accessorKey: "name",
		header: "Subscriber",
		cell: ({ row }) => {
			const firstName = row.original.surname || "";
			const lastName = row.original.givenName || "";
			return (
				<Link
					to={`/subscribers/${row.original.id}`}
					className="text-primary hover:underline"
				>
					{`${firstName} ${lastName}`.trim() || "N/A"}
				</Link>
			);
		},
	},
	{
		accessorKey: "subscriberMsisdn",
		header: "Phone Number",
	},
	{
		accessorKey: "agentName",
		header: "Agent",
		cell: ({ row }) => {
			const agentFirstName = row.original.agentFirstName || "";
			const agentLastName = row.original.agentLastName || "";
			return <span>{`${agentFirstName} ${agentLastName}`.trim() || "N/A"}</span>;
		},
	},
	{
		accessorKey: "handlerFirstName",
		header: "Handler",
		cell: ({ row }) => {
			const handler = row.original.handlerFirstName + " " + row.original.handlerLastName;
			return <span>{handler && !handler.includes("null") ? handler : "N/A"}</span>;
		},
	},
	{
		accessorKey: "idExpiryDate",
		header: "Id Expiry date",
		cell: ({ row }) => {
			const idExpiryDate = row.original.idExpiryDate;
			return <span>{idExpiryDate ? format_date(idExpiryDate) : "N/A"}</span>;
		},
	},
	{
		accessorKey: "agentNumber",
		header: "Agent Number",
	},
	{
		accessorKey: "nationality",
		header: "Nationality",
		cell: ({ row }) => {
			const nationality = row.getValue("nationality") as string;
			return <span>{nationality?.toUpperCase() || "N/A"}</span>;
		},
	},
	{
		accessorKey: "sex",
		header: "Gender",
		cell: ({ row }) => {
			const sex = row.getValue("sex") as string;
			return <span>{sex?.toUpperCase() || "N/A"}</span>;
		},
	},
	{
		accessorKey: "idType",
		header: "ID Type",
		cell: ({ row }) => {
			const idType = row.getValue("idType") as string;
			return <span>{idType?.toUpperCase() || "N/A"}</span>;
		},
	},
	{
		accessorKey: "status",
		header: "Status",
		cell: ({ row }) => {
			const status = row.getValue("status") as string;
			return <>{changeCase(status, "split")}</>;
		},
	},
	{
		accessorKey: "createdAt",
		header: "Created",
		cell: ({ row }) => {
			const created = format_date(row.getValue("createdAt"));
			return <span>{created}</span>;
		},
	},
];
