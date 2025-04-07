import { ColumnDef } from "@tanstack/react-table";
import { Badge } from "@/components/ui/badge";
import { SubscriberDataDto } from "@/hooks/types";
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
		accessorKey: "subscriberMSISDN",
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
		accessorKey: "agentNumber",
		header: "Agent Number",
	},
	{
		accessorKey: "nationality",
		header: "Nationality",
	},
	{
		accessorKey: "sex",
		header: "Gender",
	},
	{
		accessorKey: "idType",
		header: "ID Type",
	},
	{
		accessorKey: "status",
		header: "Status",
		cell: ({ row }) => {
			const status = row.getValue("status") as string;

			const getBadgeColor = (status: string) => {
				switch (status.toLowerCase()) {
					case "active":
						return "bg-green-100 text-green-800";
					case "inactive":
						return "bg-gray-100 text-gray-800";
					case "pending":
						return "bg-yellow-100 text-yellow-800";
					case "suspended":
						return "bg-red-100 text-red-800";
					default:
						return "bg-gray-100 text-gray-800";
				}
			};

			return (
				<Badge variant={"default"} className={getBadgeColor(status)}>
					{status.toUpperCase()}
				</Badge>
			);
		},
	},
	{
		accessorKey: "created_at",
		header: "Created",
		cell: ({ row }) => {
			const created = new Date(row.getValue("created_at"));
			return <span>{created.toLocaleDateString()}</span>;
		},
	},
];
