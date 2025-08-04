import { ColumnDef } from "@tanstack/react-table";
import { Link } from "react-router-dom";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { changeCase } from "@/utils/change-case";
import { format_date } from "@/utils/date";

export const companyColumns: ColumnDef<any>[] = [
	{
		accessorKey: "companyName",
		header: "Company",
		cell: ({ row }) => {
			const companyName = row.original.companyName || "";
			const initials = companyName
				.split(" ")
				.map((word: string) => word[0])
				.join("")
				.toUpperCase()
				.slice(0, 2);

			return (
				<div className="flex items-center space-x-3 hover:text-primary transition-colors duration-200">
					<Avatar className="h-8 w-8">
						<AvatarFallback>{initials || "CO"}</AvatarFallback>
					</Avatar>
					<Link to={`/companies/${row.original.id}`} className="hover:underline">
						<span className="text-sm font-medium">{companyName || "N/A"}</span>
					</Link>
				</div>
			);
		},
	},
	{
		accessorKey: "emailAddress",
		header: "Email Address",
		cell: ({ row }) => (
			<div className="text-sm text-muted-foreground">
				{row.getValue("emailAddress") || "N/A"}
			</div>
		),
	},
	{
		accessorKey: "phoneNumber",
		header: "Phone Number",
		cell: ({ row }) => (
			<div className="text-sm text-muted-foreground">
				{row.getValue("phoneNumber") || "N/A"}
			</div>
		),
	},
	{
		accessorKey: "websiteUrl",
		header: "Website",
		cell: ({ row }) => {
			const website = row.getValue("websiteUrl") as string;
			if (!website) return <div className="text-sm text-muted-foreground">N/A</div>;

			return (
				<a
					href={`https://${website}`}
					target="_blank"
					rel="noopener noreferrer"
					className="text-sm text-primary hover:underline transition-colors duration-200"
				>
					{website}
				</a>
			);
		},
	},
	{
		accessorKey: "typeOfBusiness",
		header: "Business Type",
		cell: ({ row }) => {
			const businessType = row.getValue("typeOfBusiness") as string;
			return <div className="text-sm uppercase">{businessType?.toUpperCase() || "N/A"}</div>;
		},
	},
	{
		accessorKey: "industrySector",
		header: "Industry",
		cell: ({ row }) => {
			const industry = row.getValue("industrySector") as string;
			return (
				<div className="text-sm uppercase">
					{changeCase(industry || "N/A", "capitalize")}
				</div>
			);
		},
	},
	{
		accessorKey: "dateOfRegistration",
		header: "Registration Date",
		cell: ({ row }) => {
			const date = row.getValue("dateOfRegistration") as string;
			return (
				<div className="text-sm text-muted-foreground">
					{date ? format_date(date, true) : "N/A"}
				</div>
			);
		},
	},
	{
		accessorKey: "countryOfIncorporation",
		header: "Country",
		cell: ({ row }) => (
			<div className="text-sm">{row.getValue("countryOfIncorporation") || "N/A"}</div>
		),
	},
];
