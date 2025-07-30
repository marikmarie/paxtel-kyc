import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";

export const companyMsisdnColumns: ColumnDef<any>[] = [
	{
		accessorKey: "id",
		header: "ID",
	},
	{
		accessorKey: "msisdn",
		header: "Number",
	},
	{
		accessorKey: "iccid",
		header: "ICCID",
	},
	{
		accessorKey: "imsi",
		header: "IMSI",
	},
	{
		accessorKey: "type",
		header: "Type",
		cell: ({ row }) => (
			<Badge variant="secondary" className={cn("font-normal bg-secondary text-white")}>
				{row.original.type || "N/A"}
			</Badge>
		),
	},
	{
		accessorKey: "status",
		header: "Status",
		cell: ({ row }) => {
			const status = row.original.status;
			let badgeClass = "bg-gray-100 text-gray-800";

			if (status === "ACTIVE") {
				badgeClass = "bg-green-100 text-green-800";
			} else if (status === "INACTIVE") {
				badgeClass = "bg-red-100 text-red-800";
			} else if (status === "PENDING") {
				badgeClass = "bg-yellow-100 text-yellow-800";
			}

			return (
				<Badge variant="outline" className={badgeClass}>
					{status.toUpperCase()}
				</Badge>
			);
		},
	},
	{
		accessorKey: "CreatedAt",
		header: "Created At",
		cell: ({ row }) => format(new Date(row.original.CreatedAt), "MMM dd, yyyy"),
	},
	{
		accessorKey: "UpdatedAt",
		header: "Updated At",
		cell: ({ row }) => format(new Date(row.original.UpdatedAt), "MMM dd, yyyy"),
	},
];

export const msisdnReportColumns: ColumnDef<any>[] = [
	{
		accessorKey: "id",
		header: "ID",
	},
	{
		accessorKey: "msisdn",
		header: "MSISDN",
	},
	{
		accessorKey: "category",
		header: "Category",
		cell: ({ row }) => (
			<Badge variant="outline" className="capitalize">
				{row.original.category || "N/A"}
			</Badge>
		),
	},
	{
		accessorKey: "simType",
		header: "SIM Type",
		cell: ({ row }) => (
			<Badge variant="secondary" className="capitalize">
				{row.original.simType?.replace("-", " ") || "N/A"}
			</Badge>
		),
	},
	{
		accessorKey: "status",
		header: "Status",
		cell: ({ row }) => {
			const status = row.original.status;
			let badgeClass = "bg-gray-100 text-gray-800";

			if (status === "assigned" || status === "ACTIVE") {
				badgeClass = "bg-green-100 text-green-800";
			} else if (status === "available") {
				badgeClass = "bg-blue-100 text-blue-800";
			} else if (status === "INACTIVE") {
				badgeClass = "bg-red-100 text-red-800";
			} else if (status === "PENDING") {
				badgeClass = "bg-yellow-100 text-yellow-800";
			}

			return (
				<Badge variant="outline" className={badgeClass}>
					{status?.toUpperCase()}
				</Badge>
			);
		},
	},
	{
		accessorKey: "expiryDate",
		header: "Expiry Date",
		cell: ({ row }) => {
			const expiryDate = row.original.expiryDate;
			if (!expiryDate) return "-";

			// Handle DD/MM/YYYY format
			if (expiryDate.includes("/")) {
				const [day, month, year] = expiryDate.split("/");
				const date = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
				return format(date, "MMM dd, yyyy");
			}

			// Handle ISO date format
			return format(new Date(expiryDate), "MMM dd, yyyy");
		},
	},
	{
		accessorKey: "companyId",
		header: "Company ID",
		cell: ({ row }) => row.original.companyId || "-",
	},
	{
		accessorKey: "tenantId",
		header: "Tenant ID",
		cell: ({ row }) => row.original.tenantId || "-",
	},
	{
		accessorKey: "createdAt",
		header: "Created At",
		cell: ({ row }) => format(new Date(row.original.createdAt), "MMM dd, yyyy"),
	},
	{
		accessorKey: "updatedAt",
		header: "Updated At",
		cell: ({ row }) => format(new Date(row.original.updatedAt), "MMM dd, yyyy"),
	},
];
