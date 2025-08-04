import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileUpload } from "@/components/ui/file-upload";
import { Input } from "@/components/ui/input";
import { useDistributors } from "@/hooks/useDistributors";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Building, FileText, Mail, MapPin, Phone, User } from "lucide-react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";

const distributorFormSchema = z.object({
	FirstName: z.string().min(1, "First name is required"),
	LastName: z.string().min(1, "Last name is required"),
	PaxtelMasterNumber: z.string().min(1, "Master number is required"),
	EmailAddress: z.string().email("Invalid email address"),
	BusinessName: z.string().min(1, "Business name is required"),
	TinNumber: z.string().optional(),
	IdNumber: z.string().min(1, "ID number is required"),
	Location: z
		.object({
			District: z.string().optional(),
			County: z.string().optional(),
			Subcounty: z.string().optional(),
			Parish: z.string().optional(),
			Village: z.string().optional(),
		})
		.optional(),
	CertificateOfIncorporation: z.instanceof(File, {
		message: "Certificate of Incorporation is required",
	}),
	TradingLicense: z.instanceof(File, { message: "Trading License is required" }),
	CompanyForm20: z.instanceof(File, { message: "Company Form 20 is required" }),
	BusinessOwnerPhoto: z.instanceof(File, { message: "Business Owner Photo is required" }),
	LegalLetterOfUndertaking: z.instanceof(File, { message: "Legal letter of undertaking" }),
	TaxRegistrationCertificate: z.instanceof(File, {
		message: "Tax Registration Certificate is required",
	}),
	DirectorNationalId: z.instanceof(File, { message: "Director National ID is required" }),
});

type DistributorFormData = z.infer<typeof distributorFormSchema>;

export default function AddNewDistributor() {
	const navigate = useNavigate();
	const { createDistributor, isCreatingDistributor } = useDistributors();

	const form = useForm<DistributorFormData>({
		resolver: zodResolver(distributorFormSchema),
		defaultValues: {
			FirstName: "",
			LastName: "",
			PaxtelMasterNumber: "",
			EmailAddress: "",
			BusinessName: "",
			TinNumber: "",
			IdNumber: "",
			Location: {
				District: "",
				County: "",
				Subcounty: "",
				Parish: "",
				Village: "",
			},
		},
	});

	const onSubmit = async (data: DistributorFormData) => {
		createDistributor(data);
	};

	// Add CSS animations
	const style = document.createElement("style");
	style.textContent = `
	@keyframes fade-in {
		from { opacity: 0; transform: translateY(10px); }
		to { opacity: 1; transform: translateY(0); }
	}

	.animate-fade-in {
		animation: fade-in 0.5s ease-out;
	}
`;
	document.head.appendChild(style);

	return (
		<div className="space-y-8 animate-fade-in">
			{/* Header Section */}
			<header className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-6 p-6 bg-gradient-to-r from-primary/5 via-white to-secondary/5 rounded-2xl border border-primary/10 shadow-sm">
				<div className="flex items-center gap-4">
					<Button variant="ghost" size="icon" asChild className="rounded-xl">
						<Link to="/distributors">
							<ArrowLeft className="h-4 w-4" />
						</Link>
					</Button>
					<div className="space-y-2">
						<h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
							Add New Distributor
						</h1>
						<p className="text-gray-600 font-medium">
							Fill in the details below to register a new distributor
						</p>
					</div>
				</div>
			</header>

			<form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
				{/* Personal Information Section */}
				<Card className="overflow-hidden border-gray-200/60 rounded-2xl shadow-sm">
					<CardHeader className="bg-gradient-to-r from-blue-500/10 to-blue-600/10 border-b border-gray-100/50">
						<CardTitle className="text-lg font-semibold flex items-center">
							<User className="h-5 w-5 mr-2 text-blue-600" />
							Personal Information
						</CardTitle>
					</CardHeader>
					<CardContent className="grid gap-4 md:grid-cols-2">
						<div className="space-y-2">
							<label className="text-sm font-medium">First Name</label>
							<div className="relative">
								<User className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
								<Input
									{...form.register("FirstName")}
									placeholder="Enter first name"
									className="pl-8 rounded-xl border-gray-200/60 focus:border-primary/30 focus:ring-primary/20"
								/>
							</div>
							{form.formState.errors.FirstName && (
								<p className="text-sm text-red-500">
									{form.formState.errors.FirstName.message}
								</p>
							)}
						</div>

						<div className="space-y-2">
							<label className="text-sm font-medium">Last Name</label>
							<div className="relative">
								<User className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
								<Input
									{...form.register("LastName")}
									placeholder="Enter last name"
									className="pl-8 rounded-xl border-gray-200/60 focus:border-primary/30 focus:ring-primary/20"
								/>
							</div>
							{form.formState.errors.LastName && (
								<p className="text-sm text-red-500">
									{form.formState.errors.LastName.message}
								</p>
							)}
						</div>

						<div className="space-y-2">
							<label className="text-sm font-medium">Email Address</label>
							<div className="relative">
								<Mail className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
								<Input
									{...form.register("EmailAddress")}
									type="email"
									placeholder="Enter email address"
									className="pl-8 rounded-xl border-gray-200/60 focus:border-primary/30 focus:ring-primary/20"
								/>
							</div>
							{form.formState.errors.EmailAddress && (
								<p className="text-sm text-red-500">
									{form.formState.errors.EmailAddress.message}
								</p>
							)}
						</div>

						<div className="space-y-2">
							<label className="text-sm font-medium">Master Number</label>
							<div className="relative">
								<Phone className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
								<Input
									{...form.register("PaxtelMasterNumber")}
									placeholder="Enter master number"
									className="pl-8 rounded-xl border-gray-200/60 focus:border-primary/30 focus:ring-primary/20"
								/>
							</div>
							{form.formState.errors.PaxtelMasterNumber && (
								<p className="text-sm text-red-500">
									{form.formState.errors.PaxtelMasterNumber.message}
								</p>
							)}
						</div>
					</CardContent>
				</Card>

				<Card>
					<CardHeader>
						<CardTitle>Business information</CardTitle>
					</CardHeader>
					<CardContent className="grid gap-4 md:grid-cols-2">
						<div className="space-y-2">
							<label className="text-sm font-medium">Business Name</label>
							<div className="relative">
								<Building className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
								<Input
									{...form.register("BusinessName")}
									placeholder="Enter business name"
									className="pl-8 rounded-xl border-gray-200/60 focus:border-primary/30 focus:ring-primary/20"
								/>
							</div>
							{form.formState.errors.BusinessName && (
								<p className="text-sm text-red-500">
									{form.formState.errors.BusinessName.message}
								</p>
							)}
						</div>

						<div className="space-y-2">
							<label className="text-sm font-medium">TIN Number</label>
							<div className="relative">
								<FileText className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
								<Input
									{...form.register("TinNumber")}
									placeholder="Enter TIN number"
									className="pl-8 rounded-xl border-gray-200/60 focus:border-primary/30 focus:ring-primary/20"
								/>
							</div>
							{form.formState.errors.TinNumber && (
								<p className="text-sm text-red-500">
									{form.formState.errors.TinNumber.message}
								</p>
							)}
						</div>

						<div className="space-y-2">
							<label className="text-sm font-medium">ID Number</label>
							<div className="relative">
								<FileText className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
								<Input
									{...form.register("IdNumber")}
									placeholder="Enter ID number"
									className="pl-8 rounded-xl border-gray-200/60 focus:border-primary/30 focus:ring-primary/20"
								/>
							</div>
							{form.formState.errors.IdNumber && (
								<p className="text-sm text-red-500">
									{form.formState.errors.IdNumber.message}
								</p>
							)}
						</div>
					</CardContent>
				</Card>

				{/* Location Information Section */}
				<Card className="overflow-hidden border-gray-200/60 rounded-2xl shadow-sm">
					<CardHeader className="bg-gradient-to-r from-green-500/10 to-green-600/10 border-b border-gray-100/50">
						<CardTitle className="text-lg font-semibold flex items-center">
							<MapPin className="h-5 w-5 mr-2 text-green-600" />
							Location Information
						</CardTitle>
					</CardHeader>
					<CardContent className="grid gap-4 md:grid-cols-2">
						<div className="space-y-2">
							<label className="text-sm font-medium">District</label>
							<div className="relative">
								<MapPin className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
								<Input
									{...form.register("Location.District")}
									placeholder="Enter district"
									className="pl-8 rounded-xl border-gray-200/60 focus:border-primary/30 focus:ring-primary/20"
								/>
							</div>
						</div>

						<div className="space-y-2">
							<label className="text-sm font-medium">County</label>
							<div className="relative">
								<MapPin className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
								<Input
									{...form.register("Location.County")}
									placeholder="Enter county"
									className="pl-8 rounded-xl border-gray-200/60 focus:border-primary/30 focus:ring-primary/20"
								/>
							</div>
						</div>

						<div className="space-y-2">
							<label className="text-sm font-medium">Subcounty</label>
							<div className="relative">
								<MapPin className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
								<Input
									{...form.register("Location.Subcounty")}
									placeholder="Enter subcounty"
									className="pl-8 rounded-xl border-gray-200/60 focus:border-primary/30 focus:ring-primary/20"
								/>
							</div>
						</div>

						<div className="space-y-2">
							<label className="text-sm font-medium">Parish</label>
							<div className="relative">
								<MapPin className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
								<Input
									{...form.register("Location.Parish")}
									placeholder="Enter parish"
									className="pl-8 rounded-xl border-gray-200/60 focus:border-primary/30 focus:ring-primary/20"
								/>
							</div>
						</div>

						<div className="space-y-2">
							<label className="text-sm font-medium">Village</label>
							<div className="relative">
								<MapPin className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
								<Input
									{...form.register("Location.Village")}
									placeholder="Enter village"
									className="pl-8 rounded-xl border-gray-200/60 focus:border-primary/30 focus:ring-primary/20"
								/>
							</div>
						</div>
					</CardContent>
				</Card>

				{/* Required Documents Section */}
				<Card className="overflow-hidden border-gray-200/60 rounded-2xl shadow-sm">
					<CardHeader className="bg-gradient-to-r from-purple-500/10 to-purple-600/10 border-b border-gray-100/50">
						<CardTitle className="text-lg font-semibold flex items-center">
							<FileText className="h-5 w-5 mr-2 text-purple-600" />
							Required Documents
						</CardTitle>
					</CardHeader>
					<CardContent className="grid gap-4 md:grid-cols-4">
						<div className="space-y-2">
							<FileUpload
								label="Certificate of Incorporation"
								name="CertificateOfIncorporation"
								value={form.watch("CertificateOfIncorporation")}
								onChange={(file) =>
									form.setValue("CertificateOfIncorporation", file as File)
								}
								maxSize={5 * 1024 * 1024}
								accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
							/>
							{form.formState.errors.CertificateOfIncorporation && (
								<p className="text-sm text-red-500">
									{form.formState.errors.CertificateOfIncorporation.message}
								</p>
							)}
						</div>

						<div className="space-y-2">
							<FileUpload
								label="Trading License"
								name="TradingLicense"
								value={form.watch("TradingLicense")}
								onChange={(file) => form.setValue("TradingLicense", file as File)}
								maxSize={5 * 1024 * 1024}
								accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
							/>
							{form.formState.errors.TradingLicense && (
								<p className="text-sm text-red-500">
									{form.formState.errors.TradingLicense.message}
								</p>
							)}
						</div>

						<div className="space-y-2">
							<FileUpload
								label="Company Form 20"
								name="CompanyForm20"
								value={form.watch("CompanyForm20")}
								onChange={(file) => form.setValue("CompanyForm20", file as File)}
								maxSize={5 * 1024 * 1024}
								accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
							/>
							{form.formState.errors.CompanyForm20 && (
								<p className="text-sm text-red-500">
									{form.formState.errors.CompanyForm20.message}
								</p>
							)}
						</div>

						<div className="space-y-2">
							<FileUpload
								label="Business Owner Photo"
								name="BusinessOwnerPhoto"
								value={form.watch("BusinessOwnerPhoto")}
								onChange={(file) =>
									form.setValue("BusinessOwnerPhoto", file as File)
								}
								maxSize={5 * 1024 * 1024}
								accept=".jpg,.jpeg,.png"
							/>
							{form.formState.errors.BusinessOwnerPhoto && (
								<p className="text-sm text-red-500">
									{form.formState.errors.BusinessOwnerPhoto.message}
								</p>
							)}
						</div>

						<div className="space-y-2">
							<FileUpload
								label="Tax Registration Certificate"
								name="TaxRegistrationCertificate"
								value={form.watch("TaxRegistrationCertificate")}
								onChange={(file) =>
									form.setValue("TaxRegistrationCertificate", file as File)
								}
								maxSize={5 * 1024 * 1024}
								accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
							/>
							{form.formState.errors.TaxRegistrationCertificate && (
								<p className="text-sm text-red-500">
									{form.formState.errors.TaxRegistrationCertificate.message}
								</p>
							)}
						</div>

						<div className="space-y-2">
							<FileUpload
								label="Legal letter of undertaking"
								name="LegalLetterOfUndertaking"
								value={form.watch("LegalLetterOfUndertaking")}
								onChange={(file) =>
									form.setValue("LegalLetterOfUndertaking", file as File)
								}
								maxSize={5 * 1024 * 1024}
								accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
							/>
							{form.formState.errors.LegalLetterOfUndertaking && (
								<p className="text-sm text-red-500">
									{form.formState.errors.LegalLetterOfUndertaking.message}
								</p>
							)}
						</div>

						<div className="space-y-2">
							<FileUpload
								label="Director National ID"
								name="DirectorNationalId"
								value={form.watch("DirectorNationalId")}
								onChange={(file) =>
									form.setValue("DirectorNationalId", file as File)
								}
								maxSize={5 * 1024 * 1024}
								accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
							/>
							{form.formState.errors.DirectorNationalId && (
								<p className="text-sm text-red-500">
									{form.formState.errors.DirectorNationalId.message}
								</p>
							)}
						</div>
					</CardContent>
				</Card>

				<div className="flex justify-end gap-4">
					<Button
						type="button"
						variant="outline"
						onClick={() => navigate("/distributors")}
						className="px-6 py-2.5 rounded-xl border-gray-200/60 hover:border-gray-300/60 hover:bg-gray-50 transition-all duration-300"
					>
						Cancel
					</Button>
					<Button
						type="submit"
						disabled={isCreatingDistributor}
						className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary/80 text-white transition-all duration-300 hover:scale-105 shadow-sm hover:shadow-md"
					>
						{isCreatingDistributor ? "Creating..." : "Create Distributor"}
					</Button>
				</div>
			</form>
		</div>
	);
}
