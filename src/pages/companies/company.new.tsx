import { Button } from "@/components/ui/button";
import { DatePicker } from "@/components/ui/date-picker";
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { useCompanies } from "@/hooks/useCompanies";
import { CompanyApiPayload, CompanyFormData, companyFormSchema } from "@/schemas/company.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
const businessTypes = [
	"Limited Company",
	"Partnership",
	"Sole Proprietorship",
	"Non-Profit Organization",
];

const industrySectors = [
	"Telecommunications",
	"Technology",
	"Finance",
	"Healthcare",
	"Manufacturing",
	"Retail",
	"Other",
];

export default function AddCompanyForm() {
	const navigate = useNavigate();
	const { createCompany, isCreatingCompany } = useCompanies();

	const form = useForm<CompanyFormData>({
		resolver: zodResolver(companyFormSchema),
		defaultValues: {
			companyName: "",
			emailAddress: "",
			phoneNumber: "",
			websiteUrl: "",
			typeOfBusiness: "",
			industrySector: "",
			tinNumber: "",
			dateOfRegistration: "",
			countryOfIncorporation: "",
			physicalAddress: "",
		},
	});

	const onSubmit = async (data: CompanyFormData) => {
		// Transform to PascalCase and format date
		const apiPayload: CompanyApiPayload = {
			EmailAddress: data.emailAddress,
			CompanyName: data.companyName,
			PhoneNumber: data.phoneNumber,
			TypeOfBusiness: data.typeOfBusiness,
			IndustrySector: data.industrySector,
			TinNumber: data.tinNumber,
			DateOfRegistration: data.dateOfRegistration.replace(/-/g, "/"),
			CountryOfIncorporation: data.countryOfIncorporation,
			PhysicalAddress: data.physicalAddress,
			WebsiteUrl: data.websiteUrl,
			Files: data.files,
		};

		createCompany(apiPayload);
	};

	return (
		<div className="h-full flex flex-col space-y-6 mx-auto">
			<div>
				<h1 className="text-2xl font-bold">Register New Company</h1>
				<Form {...form}>
					<form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
						<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
							<FormField
								control={form.control}
								name="companyName"
								render={({ field }) => (
									<FormItem>
										<FormLabel>Company Name</FormLabel>
										<FormControl>
											<Input placeholder="Enter company name" {...field} />
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>

							<FormField
								control={form.control}
								name="emailAddress"
								render={({ field }) => (
									<FormItem>
										<FormLabel>Email Address</FormLabel>
										<FormControl>
											<Input placeholder="Enter email address" {...field} />
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>

							<FormField
								control={form.control}
								name="phoneNumber"
								render={({ field }) => (
									<FormItem>
										<FormLabel>Phone Number</FormLabel>
										<FormControl>
											<Input placeholder="Enter phone number" {...field} />
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>

							<FormField
								control={form.control}
								name="websiteUrl"
								render={({ field }) => (
									<FormItem>
										<FormLabel>Website URL</FormLabel>
										<FormControl>
											<Input placeholder="Enter website URL" {...field} />
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>

							<FormField
								control={form.control}
								name="typeOfBusiness"
								render={({ field }) => (
									<FormItem>
										<FormLabel>Type of Business</FormLabel>
										<Select
											onValueChange={field.onChange}
											defaultValue={field.value}
										>
											<FormControl>
												<SelectTrigger>
													<SelectValue placeholder="Select business type" />
												</SelectTrigger>
											</FormControl>
											<SelectContent>
												{businessTypes.map((type) => (
													<SelectItem key={type} value={type}>
														{type}
													</SelectItem>
												))}
											</SelectContent>
										</Select>
										<FormMessage />
									</FormItem>
								)}
							/>

							<FormField
								control={form.control}
								name="industrySector"
								render={({ field }) => (
									<FormItem>
										<FormLabel>Industry Sector</FormLabel>
										<Select
											onValueChange={field.onChange}
											defaultValue={field.value}
										>
											<FormControl>
												<SelectTrigger>
													<SelectValue placeholder="Select industry sector" />
												</SelectTrigger>
											</FormControl>
											<SelectContent>
												{industrySectors.map((sector) => (
													<SelectItem key={sector} value={sector}>
														{sector}
													</SelectItem>
												))}
											</SelectContent>
										</Select>
										<FormMessage />
									</FormItem>
								)}
							/>

							<FormField
								control={form.control}
								name="tinNumber"
								render={({ field }) => (
									<FormItem>
										<FormLabel>TIN Number</FormLabel>
										<FormControl>
											<Input placeholder="Enter TIN number" {...field} />
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>

							<FormField
								control={form.control}
								name="dateOfRegistration"
								render={({ field }) => (
									<FormItem>
										<div className="flex flex-col gap-2">
											<FormLabel>Date of Registration</FormLabel>
											<FormControl>
												<DatePicker
													date={
														field.value
															? new Date(field.value)
															: undefined
													}
													onSelect={(date) =>
														field.onChange(
															date
																? date.toISOString().split("T")[0]
																: ""
														)
													}
												/>
											</FormControl>
										</div>
										<FormMessage />
									</FormItem>
								)}
							/>

							<FormField
								control={form.control}
								name="countryOfIncorporation"
								render={({ field }) => (
									<FormItem>
										<FormLabel>Country of Incorporation</FormLabel>
										<FormControl>
											<Input placeholder="Enter country" {...field} />
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>

							<FormField
								control={form.control}
								name="physicalAddress"
								render={({ field }) => (
									<FormItem>
										<FormLabel>Physical Address</FormLabel>
										<FormControl>
											<Input
												placeholder="Enter physical address"
												{...field}
											/>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
						</div>

						<div className="flex justify-end gap-4">
							<Button
								type="button"
								variant="outline"
								onClick={() => navigate("/companies")}
							>
								Cancel
							</Button>
							<Button type="submit" disabled={isCreatingCompany}>
								{isCreatingCompany ? "Creating..." : "Create Company"}
							</Button>
						</div>
					</form>
				</Form>
			</div>
		</div>
	);
}
