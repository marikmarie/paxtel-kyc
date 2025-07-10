import { Button } from "@/components/ui/button";
import { DatePicker } from "@/components/ui/date-picker";
import { FileUpload } from "@/components/ui/file-upload";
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
import { CompanyFormData, companyFormSchema } from "@/schemas/company.schema";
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
			files: {
				certificateOfIncorporation: undefined,
				tradingLicense: undefined,
				requestLetter: undefined,
				companyForm7: undefined,
				companyForm18: undefined,
			},
		},
	});

	const onSubmit = async (data: CompanyFormData) => {
		const formData = new FormData();
		formData.append("CompanyName", data.companyName);
		formData.append("EmailAddress", data.emailAddress.trim());
		formData.append("PhoneNumber", data.phoneNumber);
		formData.append("TypeOfBusiness", data.typeOfBusiness);
		formData.append("IndustrySector", data.industrySector);
		formData.append("TinNumber", data.tinNumber);

		// Format date as YYYY/MM/DD
		let date = data.dateOfRegistration;
		if (date.includes("-")) {
			const [year, month, day] = date.split("-");
			date = `${year}/${month}/${day}`;
		}
		formData.append("DateOfRegistration", date);

		formData.append("CountryOfIncorporation", data.countryOfIncorporation);
		formData.append("PhysicalAddress", data.physicalAddress);
		if (data.websiteUrl) formData.append("WebsiteUrl", data.websiteUrl);

		if (data.files) {
			if (data.files.certificateOfIncorporation)
				formData.append(
					"Files.CertificateOfIncorporation",
					data.files.certificateOfIncorporation
				);
			if (data.files.tradingLicense)
				formData.append("Files.TradingLicense", data.files.tradingLicense);
			if (data.files.requestLetter)
				formData.append("Files.RequestLetter", data.files.requestLetter);
			if (data.files.companyForm7)
				formData.append("Files.CompanyForm7", data.files.companyForm7);
			if (data.files.companyForm18)
				formData.append("Files.CompanyForm18", data.files.companyForm18);
		}

		createCompany(formData);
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

						{/* File Uploads */}
						<div className="grid grid-cols-4 md:grid-cols-3 gap-6">
							<FormField
								control={form.control}
								name="files.certificateOfIncorporation"
								render={({ field: { value, onChange, ...field } }) => (
									<FormItem>
										<FormLabel>Certificate of Incorporation</FormLabel>
										<FormControl>
											<FileUpload
												{...field}
												value={value}
												onChange={(file) => onChange(file || undefined)}
												accept=".pdf,.jpg,.jpeg,.png"
												maxSize={5 * 1024 * 1024}
											/>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
							<FormField
								control={form.control}
								name="files.tradingLicense"
								render={({ field: { value, onChange, ...field } }) => (
									<FormItem>
										<FormLabel>Trading License</FormLabel>
										<FormControl>
											<FileUpload
												{...field}
												value={value}
												onChange={(file) => onChange(file || undefined)}
												accept=".pdf,.jpg,.jpeg,.png"
												maxSize={5 * 1024 * 1024}
											/>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
							<FormField
								control={form.control}
								name="files.requestLetter"
								render={({ field: { value, onChange, ...field } }) => (
									<FormItem>
										<FormLabel>Request Letter</FormLabel>
										<FormControl>
											<FileUpload
												{...field}
												value={value}
												onChange={(file) => onChange(file || undefined)}
												accept=".pdf,.jpg,.jpeg,.png"
												maxSize={5 * 1024 * 1024}
											/>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
							<FormField
								control={form.control}
								name="files.companyForm7"
								render={({ field: { value, onChange, ...field } }) => (
									<FormItem>
										<FormLabel>Company Form 7</FormLabel>
										<FormControl>
											<FileUpload
												{...field}
												value={value}
												onChange={(file) => onChange(file || undefined)}
												accept=".pdf,.jpg,.jpeg,.png"
												maxSize={5 * 1024 * 1024}
											/>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
							<FormField
								control={form.control}
								name="files.companyForm18"
								render={({ field: { value, onChange, ...field } }) => (
									<FormItem>
										<FormLabel>Company Form 18</FormLabel>
										<FormControl>
											<FileUpload
												{...field}
												value={value}
												onChange={(file) => onChange(file || undefined)}
												accept=".pdf,.jpg,.jpeg,.png"
												maxSize={5 * 1024 * 1024}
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
