import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { useCompanies } from "@/hooks/useCompanies";
import { CompanyFormData, companyFormSchema } from "@/schemas/company.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import {
	Building2,
	ChevronDownIcon,
	FileText,
	Flag,
	Globe,
	Hash,
	Mail,
	MapPin,
	Phone,
} from "lucide-react";
import { useState } from "react";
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

const requiredDocuments = [
	{ key: "certificateOfIncorporation", label: "Certificate of Incorporation", required: true },
	{ key: "tradingLicense", label: "Trading License", required: true },
	{ key: "requestLetter", label: "Request Letter", required: false },
	{ key: "companyForm7", label: "Company Form 7", required: false },
	{ key: "companyForm18", label: "Company Form 18", required: false },
];

export default function AddCompanyForm() {
	const navigate = useNavigate();
	const { createCompany, isCreatingCompany } = useCompanies();
	const [open, setOpen] = useState(false);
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
		let formattedDate = data.dateOfRegistration;
		if (formattedDate.includes("-")) {
			const [year, month, day] = formattedDate.split("-");
			formattedDate = `${year}/${month}/${day}`;
		}
		formData.append("DateOfRegistration", formattedDate);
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
		<div className="space-y-8 animate-fade-in">
			<div className="space-y-8 animate-fade-in">
				{/* Header */}
				<header className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-6 p-6 bg-gradient-to-r from-primary/5 via-white to-secondary/5 rounded-2xl border border-primary/10 shadow-sm">
					<div className="flex items-center gap-4">
						<Button
							variant="ghost"
							size="icon"
							onClick={() => navigate("/companies")}
							className="rounded-xl hover:bg-primary/10 transition-all duration-300"
						>
							<ChevronDownIcon className="h-4 w-4 rotate-90" />
						</Button>
						<div className="space-y-2">
							<h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
								Register New Company
							</h1>
							<p className="text-gray-600 font-medium">
								Complete the form below to register your company. Required fields
								are marked with an asterisk (*).
							</p>
						</div>
					</div>
				</header>

				<Form {...form}>
					<form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
						{/* Company Information Card */}
						<Card className="shadow-sm border-0 bg-white">
							<CardHeader className="pb-4">
								<CardTitle className="flex items-center gap-2 text-xl">
									<Building2 className="h-5 w-5 text-primary" />
									Company Information
								</CardTitle>
							</CardHeader>
							<CardContent className="space-y-6">
								<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
									<FormField
										control={form.control}
										name="companyName"
										render={({ field }) => (
											<FormItem className="md:col-span-2">
												<FormLabel className="flex items-center gap-2">
													<Building2 className="h-4 w-4" />
													Company Name *
												</FormLabel>
												<FormControl>
													<Input
														placeholder="Enter your company name"
														{...field}
														className="h-11"
													/>
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>

									<FormField
										control={form.control}
										name="tinNumber"
										render={({ field }) => (
											<FormItem>
												<FormLabel className="flex items-center gap-2">
													<Hash className="h-4 w-4" />
													TIN Number *
												</FormLabel>
												<FormControl>
													<Input
														placeholder="Enter TIN number"
														{...field}
														className="h-11"
													/>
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
												<FormLabel>Type of Business *</FormLabel>
												<Select
													onValueChange={field.onChange}
													defaultValue={field.value}
												>
													<FormControl>
														<SelectTrigger className="h-11">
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
												<FormLabel>Industry Sector *</FormLabel>
												<Select
													onValueChange={field.onChange}
													defaultValue={field.value}
												>
													<FormControl>
														<SelectTrigger className="h-11">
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
										name="dateOfRegistration"
										render={({ field }) => (
											<FormItem>
												<FormLabel className="flex items-center gap-2">
													<Hash className="h-4 w-4" />
													Date of Registration *
												</FormLabel>
												<Popover open={open} onOpenChange={setOpen}>
													<PopoverTrigger asChild>
														<FormControl>
															<Button
																variant="outline"
																className="w-48 justify-between font-normal"
															>
																{field.value
																	? new Date(
																			field.value
																	  ).toLocaleDateString()
																	: "Select date"}
																<ChevronDownIcon />
															</Button>
														</FormControl>
													</PopoverTrigger>
													<PopoverContent
														className="w-auto overflow-hidden p-0"
														align="start"
													>
														<Calendar
															mode="single"
															selected={
																field.value
																	? new Date(field.value)
																	: undefined
															}
															captionLayout="dropdown"
															onSelect={(selectedDate) => {
																if (selectedDate) {
																	field.onChange(
																		selectedDate
																			.toISOString()
																			.split("T")[0]
																	);
																}
																setOpen(false);
															}}
														/>
													</PopoverContent>
												</Popover>
												<FormMessage />
											</FormItem>
										)}
									/>

									<FormField
										control={form.control}
										name="countryOfIncorporation"
										render={({ field }) => (
											<FormItem>
												<FormLabel className="flex items-center gap-2">
													<Flag className="h-4 w-4" />
													Country of Incorporation *
												</FormLabel>
												<FormControl>
													<Input
														placeholder="Enter country"
														{...field}
														className="h-11"
													/>
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>
								</div>
							</CardContent>
						</Card>

						{/* Contact Information Card */}
						<Card className="shadow-sm border-0 bg-white">
							<CardHeader className="pb-4">
								<CardTitle className="flex items-center gap-2 text-xl">
									<Phone className="h-5 w-5 text-primary" />
									Contact Information
								</CardTitle>
							</CardHeader>
							<CardContent className="space-y-6">
								<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
									<FormField
										control={form.control}
										name="emailAddress"
										render={({ field }) => (
											<FormItem>
												<FormLabel className="flex items-center gap-2">
													<Mail className="h-4 w-4" />
													Email Address *
												</FormLabel>
												<FormControl>
													<Input
														type="email"
														placeholder="Enter email address"
														{...field}
														className="h-11"
													/>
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
												<FormLabel className="flex items-center gap-2">
													<Phone className="h-4 w-4" />
													Phone Number *
												</FormLabel>
												<FormControl>
													<Input
														type="tel"
														placeholder="Enter phone number"
														{...field}
														className="h-11"
													/>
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
												<FormLabel className="flex items-center gap-2">
													<Globe className="h-4 w-4" />
													Website URL
												</FormLabel>
												<FormControl>
													<Input
														type="url"
														placeholder="https://your-website.com"
														{...field}
														className="h-11"
													/>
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
												<FormLabel className="flex items-center gap-2">
													<MapPin className="h-4 w-4" />
													Physical Address *
												</FormLabel>
												<FormControl>
													<Input
														placeholder="Enter physical address"
														{...field}
														className="h-11"
													/>
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>
								</div>
							</CardContent>
						</Card>

						{/* Document Upload Card */}
						<Card className="shadow-sm border-0 bg-white">
							<CardHeader className="pb-4">
								<CardTitle className="flex items-center gap-2 text-xl">
									<FileText className="h-5 w-5 text-primary" />
									Required Documents
								</CardTitle>
								<p className="text-sm text-gray-600 mt-2">
									Upload the following documents. Accepted formats: PDF, JPG,
									JPEG, PNG (Max 5MB each)
								</p>
							</CardHeader>
							<CardContent>
								<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
									{requiredDocuments.map((doc) => (
										<FormField
											key={doc.key}
											control={form.control}
											name={`files.${doc.key}` as any}
											render={({ field: { value, onChange, ...field } }) => (
												<FormItem className="space-y-3">
													<FormLabel className="flex items-center gap-2">
														<FileText className="h-4 w-4" />
														{doc.label}
														{doc.required && (
															<Badge
																variant="secondary"
																className="text-xs bg-primary/10 text-primary"
															>
																Required
															</Badge>
														)}
													</FormLabel>
													<FormControl>
														<FileUpload
															{...field}
															value={value}
															onChange={(file) =>
																onChange(file || undefined)
															}
															accept=".pdf,.jpg,.jpeg,.png"
															maxSize={5 * 1024 * 1024}
														/>
													</FormControl>
													<FormMessage />
												</FormItem>
											)}
										/>
									))}
								</div>
							</CardContent>
						</Card>

						{/* Action Buttons */}
						<Card className="shadow-sm border-0 bg-white">
							<CardContent className="pt-6">
								<Separator className="mb-6" />
								<div className="flex flex-col sm:flex-row justify-end gap-4">
									<Button
										type="button"
										variant="outline"
										onClick={() => navigate("/companies")}
										className="h-11 px-8"
									>
										Cancel
									</Button>
									<Button
										type="submit"
										disabled={isCreatingCompany}
										className="h-11 px-8 bg-primary hover:bg-primary/80"
									>
										{isCreatingCompany ? (
											<>
												<div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
												Creating Company...
											</>
										) : (
											"Create Company"
										)}
									</Button>
								</div>
							</CardContent>
						</Card>
					</form>
				</Form>
			</div>

			<style>{`
				@keyframes fade-in {
					from {
						opacity: 0;
						transform: translateY(20px);
					}
					to {
						opacity: 1;
						transform: translateY(0);
					}
				}

				.animate-fade-in {
					animation: fade-in 0.6s ease-out;
				}
			`}</style>
		</div>
	);
}
