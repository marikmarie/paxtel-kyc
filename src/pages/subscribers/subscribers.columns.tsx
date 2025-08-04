import { SubscriberDataDto } from "@/hooks/types";
import { changeCase } from "@/utils/change-case";
import { format_date } from "@/utils/date";
import { ColumnDef } from "@tanstack/react-table";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Link } from "react-router-dom";

export const subscriberColumns: ColumnDef<SubscriberDataDto>[] = [
	{
		accessorKey: "name",
		header: "Subscriber",
		cell: ({ row }) => {
			if (!row.original.surname || !row.original.givenName)
				return (
					<div className="text-sm">
						{row.original.surname || row.original.givenName || "N/A"}
					</div>
				);

			const firstName = row.original.surname || "";
			const lastName = row.original.givenName || "";
			const fullName = `${firstName} ${lastName}`.trim();
			const initials = (firstName[0] || "") + (lastName[0] || "");

			return (
				<div className="flex items-center space-x-3 hover:text-primary transition-colors duration-200">
					<Avatar className="h-8 w-8">
						<AvatarFallback>{initials.toUpperCase() || "NA"}</AvatarFallback>
					</Avatar>
					<Link to={`/subscribers/${row.original.id}`} className="hover:underline">
						<span className="text-sm font-medium">{fullName || "N/A"}</span>
					</Link>
				</div>
			);
		},
	},
	{
		accessorKey: "subscriberMsisdn",
		header: "Phone Number",
		cell: ({ row }) => (
			<div className="text-sm text-muted-foreground">
				{row.getValue("subscriberMsisdn") || "N/A"}
			</div>
		),
	},
	{
		accessorKey: "agentName",
		header: "Agent",
		cell: ({ row }) => {
			const firstName = row.original.agentFirstName || "";
			const lastName = row.original.agentLastName || "";
			const fullName = `${firstName} ${lastName}`.trim();

			return <div className="text-sm">{fullName || "N/A"}</div>;
		},
	},
	{
		accessorKey: "handlerFirstName",
		header: "Handler",
		cell: ({ row }) => {
			const handler = `${row.original.handlerFirstName || ""} ${
				row.original.handlerLastName || ""
			}`.trim();
			return (
				<div className="text-sm">
					{handler && !handler.includes("null") ? handler : "N/A"}
				</div>
			);
		},
	},
	{
		accessorKey: "distributorName",
		header: "Distributor",
		cell: ({ row }) => <div className="text-sm">{row.original.distributorName || "N/A"}</div>,
	},
	{
		accessorKey: "agentNumber",
		header: "Agent Number",
		cell: ({ row }) => <div className="text-sm">{row.getValue("agentNumber") || "N/A"}</div>,
	},
	{
		accessorKey: "nationality",
		header: "Nationality",
		cell: ({ row }) => {
			const nationality = row.getValue("nationality") as string;
			return <div className="text-sm uppercase">{nationality?.toUpperCase() || "N/A"}</div>;
		},
	},
	{
		accessorKey: "sex",
		header: "Gender",
		cell: ({ row }) => {
			const sex = row.getValue("sex") as string;
			return <div className="text-sm uppercase">{sex?.toUpperCase() || "N/A"}</div>;
		},
	},
	{
		accessorKey: "idType",
		header: "ID Type",
		cell: ({ row }) => {
			const idType = row.getValue("idType") as string;
			return <div className="text-sm uppercase">{idType?.toUpperCase() || "N/A"}</div>;
		},
	},
	{
		accessorKey: "status",
		header: "Status",
		cell: ({ row }) => {
			const status = row.getValue("status") as string;
			return (
				<div className="text-sm uppercase">{changeCase(status || "N/A", "capitalize")}</div>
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
