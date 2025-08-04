import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { changeCase } from "@/utils/change-case";
import { ColumnDef } from "@tanstack/react-table";
import { Mail, Phone, Shield, CheckCircle, XCircle, Calendar } from "lucide-react";
import { format } from "date-fns";

export const createColumns = (
	activateAdmin: (id: number) => void,
	deactivateAdmin: (id: number) => void
): ColumnDef<any>[] => [
	{
		accessorKey: "name",
		header: "Administrator",
		cell: ({ row }) => {
			const firstName = row.original.firstName || "";
			const lastName = row.original.lastName || "";
			const fullName = `${firstName} ${lastName}`.trim();
			const initials = (firstName[0] || "") + (lastName[0] || "");

			return (
				<div className="flex items-center space-x-3">
					<Avatar className="h-8 w-8">
						<AvatarFallback>{initials.toUpperCase() || "NA"}</AvatarFallback>
					</Avatar>
					<span className="text-sm font-medium">{fullName || "N/A"}</span>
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
		accessorKey: "role",
		header: "Role",
		cell: ({ row }) => (
			<Badge className="bg-purple-100 text-purple-800 hover:bg-purple-200 rounded-full text-xs">
				<Shield className="h-3 w-3 mr-1" />
				{changeCase(row.original.role, "upper") || "N/A"}
			</Badge>
		),
	},
	{
		accessorKey: "status",
		header: "Status",
		cell: ({ row }) => {
			const status = row.original.status?.toLowerCase();
			const isActive = status === "active";

			return (
				<Badge
					className={`${
						isActive ? "bg-emerald-100 text-emerald-800" : "bg-red-100 text-red-800"
					} rounded-full text-xs`}
				>
					{isActive ? (
						<CheckCircle className="h-3 w-3 mr-1" />
					) : (
						<XCircle className="h-3 w-3 mr-1" />
					)}
					{row.original.status || "N/A"}
				</Badge>
			);
		},
	},
	{
		accessorKey: "createdAt",
		header: "Created",
		cell: ({ row }) => {
			const created = row.original.createdAt;
			return (
				<div className="flex items-center space-x-2 text-sm text-muted-foreground">
					<Calendar className="h-4 w-4" />
					<span>{created ? format(new Date(created), "MMM d, yyyy") : "N/A"}</span>
				</div>
			);
		},
	},
	{
		accessorKey: "actions",
		header: "Actions",
		cell: ({ row }) => {
			const admin = row.original;
			const isActive = admin.status?.toLowerCase() === "active";

			return (
				<div className="flex items-center space-x-2">
					{isActive ? (
						<Button
							variant="outline"
							size="sm"
							onClick={() => deactivateAdmin(admin.id)}
							className="rounded-full border-red-200 text-red-700 hover:bg-red-50 hover:border-red-300 transition-all duration-300"
						>
							<XCircle className="h-3 w-3 mr-1" />
							Deactivate
						</Button>
					) : (
						<Button
							variant="outline"
							size="sm"
							onClick={() => activateAdmin(admin.id)}
							className="rounded-full border-emerald-200 text-emerald-700 hover:bg-emerald-50 hover:border-emerald-300 transition-all duration-300"
						>
							<CheckCircle className="h-3 w-3 mr-1" />
							Activate
						</Button>
					)}
				</div>
			);
		},
	},
];
