import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { changeCase } from "@/utils/change-case";
import { ColumnDef } from "@tanstack/react-table";
import { useAdmins } from "@/hooks/useAdmins";

export const columns: ColumnDef<any>[] = [
	{
		accessorKey: "name",
		header: "Name",
		cell: ({ row }) => `${row.original.firstName} ${row.original.lastName}`,
	},
	{
		accessorKey: "msisdn",
		header: "Phone Number",
	},
	{
		accessorKey: "emailAddress",
		header: "Email Address",
	},
	{
		accessorKey: "role",
		header: "Role",
		cell: ({ row }) => changeCase(row.original.role, "upper"),
	},
	{
		accessorKey: "status",
		header: "Status",
		cell: ({ row }) => (
			<>
				{row.original.status.toLowerCase() === "active" ? (
					<Badge variant="outline" className="bg-blue-500 text-white">
						ACTIVE
					</Badge>
				) : (
					<Badge variant="outline" className="bg-gray-500 text-white">
						INACTIVE
					</Badge>
				)}
			</>
		),
	},
	{
		accessorKey: "actions",
		header: "Actions",
		cell: ({ row }) => {
			const { activateAdmin, deactivateAdmin } = useAdmins();
			const admin = row.original;
			return (
				<div>
					{admin.status.toLowerCase() === "active" ? (
						<Button
							variant="outline"
							className="bg-red-500 text-white hover:bg-red-600 px-4"
							onClick={() => deactivateAdmin(admin.id)}
						>
							Deactivate
						</Button>
					) : (
						<Button
							variant="outline"
							className="bg-green-500 text-white hover:bg-green-600 px-4"
							onClick={() => activateAdmin(admin.id)}
						>
							Activate
						</Button>
					)}
				</div>
			);
		},
	},
];
