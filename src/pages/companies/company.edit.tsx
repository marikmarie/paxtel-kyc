import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { companyFormSchema, CompanyFormData } from "@/schemas/company.schema";
import { useCompanies } from "@/hooks/useCompanies";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { FileUpload } from "@/components/ui/file-upload";
import { toast } from "sonner";
import { useEffect } from "react";
import { DatePicker } from "@/components/ui/date-picker";
import {
	ArrowLeft,
	Building2,
	FileText,
	Globe,
	Mail,
	MapPin,
	Phone,
	Save,
	Upload,
} from "lucide-react";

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

export default function EditCompanyForm() {
	const navigate = useNavigate();
	const { id } = useParams<{ id: string }>();
	const { company, updateCompany, isUpdatingCompany } = useCompanies(Number(id));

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
			files: {},
		},
	});

	useEffect(() => {
		if (company) {
			form.reset({
				companyName: company.bio.companyName,
				emailAddress: company.bio.emailAddress,
				phoneNumber: company.bio.phoneNumber,
				websiteUrl: company.bio.websiteUrl,
				typeOfBusiness: company.bio.typeOfBusiness,
				industrySector: company.bio.industrySector,
				tinNumber: company.bio.tinNumber,
				dateOfRegistration: company.bio.dateOfRegistration,
				countryOfIncorporation: company.bio.countryOfIncorporation,
				physicalAddress: company.bio.physicalAddress,
				files: {},
			});
		}
	}, [company, form]);

	const onSubmit = async (data: CompanyFormData) => {
		if (!id) return;
		try {
			await updateCompany({ id: Number(id), data });
			toast.success("Company updated successfully");
			navigate(`/companies/${id}`);
		} catch (error) {
			console.error("Error updating company:", error);
			toast.error("Failed to update company. Please try again.");
		}
	};

	return (
		<div className="space-y-6">
			{/* Header */}
			<div className="flex items-center gap-4">
				<Button variant="ghost" size="icon" onClick={() => navigate(`/companies/${id}`)}>
					<ArrowLeft className="h-4 w-4" />
				</Button>
				<div>
					<h1 className="text-2xl font-bold">Edit Company</h1>
					<p className="text-sm text-gray-500">
						Update company information and documents
					</p>
				</div>
			</div>

			<Form {...form}>
				<form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
					{/* Basic Information */}
					<Card>
						<CardHeader>
							<CardTitle className="flex items-center gap-2">
								<Building2 className="h-5 w-5 text-blue-600" />
								Basic Information
							</CardTitle>
						</CardHeader>
						<CardContent>
							<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
								<FormField
									control={form.control}
									name="companyName"
									render={({ field }) => (
										<FormItem>
											<FormLabel>Company Name *</FormLabel>
											<FormControl>
												<Input
													placeholder="Enter company name"
													{...field}
												/>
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
											<FormLabel>Email Address *</FormLabel>
											<FormControl>
												<div className="relative">
													<Mail className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
													<Input
														placeholder="Enter email address"
														className="pl-10"
														{...field}
													/>
												</div>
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
											<FormLabel>Phone Number *</FormLabel>
											<FormControl>
												<div className="relative">
													<Phone className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
													<Input
														placeholder="Enter phone number"
														className="pl-10"
														{...field}
													/>
												</div>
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
												<div className="relative">
													<Globe className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
													<Input
														placeholder="Enter website URL"
														className="pl-10"
														{...field}
													/>
												</div>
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
												value={field.value}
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
											<FormLabel>Industry Sector *</FormLabel>
											<Select
												onValueChange={field.onChange}
												value={field.value}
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
											<FormLabel>TIN Number *</FormLabel>
											<FormControl>
												<Input placeholder="Enter TIN number" {...field} />
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>

								<FormField
									control={form.control}
									name="countryOfIncorporation"
									render={({ field }) => (
										<FormItem>
											<FormLabel>Country of Incorporation *</FormLabel>
											<FormControl>
												<Input placeholder="Enter country" {...field} />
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
											<FormLabel>Date of Registration *</FormLabel>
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
											<FormMessage />
										</FormItem>
									)}
								/>

								<FormField
									control={form.control}
									name="physicalAddress"
									render={({ field }) => (
										<FormItem className="md:col-span-2">
											<FormLabel>Physical Address *</FormLabel>
											<FormControl>
												<div className="relative">
													<MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
													<Input
														placeholder="Enter physical address"
														className="pl-10"
														{...field}
													/>
												</div>
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>
							</div>
						</CardContent>
					</Card>

					{/* Documents Upload */}
					<Card>
						<CardHeader>
							<CardTitle className="flex items-center gap-2">
								<FileText className="h-5 w-5 text-blue-600" />
								Update Documents
							</CardTitle>
							<p className="text-sm text-gray-500">
								Upload new documents to replace existing ones
							</p>
						</CardHeader>
						<CardContent>
							<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
								<FormField
									control={form.control}
									name="files.CertificateOfIncorporation"
									render={({ field: { value, onChange, ...field } }) => (
										<FormItem>
											<FormLabel>Certificate of Incorporation</FormLabel>
											<FormControl>
												<FileUpload
													{...field}
													value={value}
													onChange={(file) => onChange(file || undefined)}
													accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
													maxSize={10 * 1024 * 1024}
													placeholder="Upload certificate"
												/>
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>

								<FormField
									control={form.control}
									name="files.TradingLicense"
									render={({ field: { value, onChange, ...field } }) => (
										<FormItem>
											<FormLabel>Trading License</FormLabel>
											<FormControl>
												<FileUpload
													{...field}
													value={value}
													onChange={(file) => onChange(file || undefined)}
													accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
													maxSize={10 * 1024 * 1024}
													placeholder="Upload trading license"
												/>
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>

								<FormField
									control={form.control}
									name="files.RequestLetter"
									render={({ field: { value, onChange, ...field } }) => (
										<FormItem>
											<FormLabel>Request Letter</FormLabel>
											<FormControl>
												<FileUpload
													{...field}
													value={value}
													onChange={(file) => onChange(file || undefined)}
													accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
													maxSize={10 * 1024 * 1024}
													placeholder="Upload request letter"
												/>
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>

								<FormField
									control={form.control}
									name="files.CompanyForm7"
									render={({ field: { value, onChange, ...field } }) => (
										<FormItem>
											<FormLabel>Company Form 7</FormLabel>
											<FormControl>
												<FileUpload
													{...field}
													value={value}
													onChange={(file) => onChange(file || undefined)}
													accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
													maxSize={10 * 1024 * 1024}
													placeholder="Upload company form 7"
												/>
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>

								<FormField
									control={form.control}
									name="files.CompanyForm18"
									render={({ field: { value, onChange, ...field } }) => (
										<FormItem>
											<FormLabel>Company Form 18</FormLabel>
											<FormControl>
												<FileUpload
													{...field}
													value={value}
													onChange={(file) => onChange(file || undefined)}
													accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
													maxSize={10 * 1024 * 1024}
													placeholder="Upload company form 18"
												/>
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>
							</div>
						</CardContent>
					</Card>

					<Separator />

					{/* Form Actions */}
					<div className="flex justify-end gap-4">
						<Button
							type="button"
							variant="outline"
							onClick={() => navigate(`/companies/${id}`)}
						>
							Cancel
						</Button>
						<Button
							type="submit"
							disabled={isUpdatingCompany}
							className="min-w-[120px]"
						>
							{isUpdatingCompany ? (
								<>
									<Upload className="h-4 w-4 mr-2 animate-spin" />
									Updating...
								</>
							) : (
								<>
									<Save className="h-4 w-4 mr-2" />
									Update Company
								</>
							)}
						</Button>
					</div>
				</form>
			</Form>
		</div>
	);
}
