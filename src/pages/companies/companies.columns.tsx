import { ColumnDef } from "@tanstack/react-table";
import { Link } from "react-router-dom";

export const companyColumns: ColumnDef<any>[] = [
	{
		accessorKey: "companyName",
		header: "Company Name",
		cell: ({ row }) => (
			<Link to={`/companies/${row.original.id}`} className="text-primary hover:underline">
				{row.getValue("companyName")}
			</Link>
		),
	},
	{
		accessorKey: "emailAddress",
		header: "Email Address",
		cell: ({ row }) => row.getValue("emailAddress"),
	},
	{
		accessorKey: "phoneNumber",
		header: "Phone Number",
		cell: ({ row }) => row.getValue("phoneNumber"),
	},
	{
		accessorKey: "websiteUrl",
		header: "Website",
		cell: ({ row }) => (
			<a
				href={`https://${row.getValue("websiteUrl")}`}
				target="_blank"
				rel="noopener noreferrer"
				className="text-primary hover:underline"
			>
				{row.getValue("websiteUrl")}
			</a>
		),
	},
	{
		accessorKey: "typeOfBusiness",
		header: "Type of Business",
		cell: ({ row }) => row.getValue("typeOfBusiness"),
	},
	{
		accessorKey: "industrySector",
		header: "Industry Sector",
		cell: ({ row }) => row.getValue("industrySector"),
	},
	{
		accessorKey: "dateOfRegistration",
		header: "Date of Registration",
		cell: ({ row }) => row.getValue("dateOfRegistration"),
	},
	{
		accessorKey: "countryOfIncorporation",
		header: "Country of Incorporation",
		cell: ({ row }) => row.getValue("countryOfIncorporation"),
	},
];
