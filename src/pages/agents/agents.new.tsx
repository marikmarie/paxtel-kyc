import { Button } from "@/components/ui/button";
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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useAgents } from "@/hooks/useAgents";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Building2, FileText, MapPin, Phone, User, Upload } from "lucide-react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { z } from "zod";

const agentFormSchema = z.object({
	FirstName: z.string().min(1, "First name is required"),
	LastName: z.string().min(1, "Last name is required"),
	Role: z.enum(["SUPERAGENT", "SALESAGENT"], { required_error: "Agent type is required" }),
	Msisdn: z.string().regex(/^[0-9]+$/, "Should be a valid phone number"),
	EmailAddress: z.string().email("Invalid email address"),
	BusinessName: z.string().min(1, "Business name is required"),
	TinNumber: z.string().min(1, "TIN number is required"),
	Distributor: z.string().optional(),
	Location: z.object({
		District: z.string().min(1, "District is required"),
		County: z.string().optional(),
		Subcounty: z.string().optional(),
		Parish: z.string().min(1, "Parish is required"),
		Village: z.string().min(1, "Village is required"),
	}),
	TradingLicence: z.instanceof(File).optional(),
	LCLetter: z.instanceof(File).optional(),
	SiteVisitReport: z.instanceof(File).optional(),
	FingerPrint: z.instanceof(File).optional(),
});

type AgentFormData = z.infer<typeof agentFormSchema>;

export default function AddNewAgent() {
	const navigate = useNavigate();
	const { createAgent } = useAgents();

	const form = useForm<AgentFormData>({
		resolver: zodResolver(agentFormSchema),
		defaultValues: {
			FirstName: "",
			LastName: "",
			Role: undefined,
			Msisdn: "",
			EmailAddress: "",
			BusinessName: "",
			TinNumber: "",
			Distributor: "",
			Location: {
				District: "",
				County: "",
				Subcounty: "",
				Parish: "",
				Village: "",
			},
		},
	});

	const onSubmit = async (data: AgentFormData) => {
		try {
			await createAgent.mutateAsync(data);
			navigate("/agents");
		} catch (error) {
			console.error("Error creating agent:", error);
		}
	};

	return (
		<div className="space-y-6">
			{/* Header */}
			<div className="flex items-center gap-4">
				<Button variant="ghost" size="icon" onClick={() => navigate("/agents")}>
					<ArrowLeft className="h-4 w-4" />
				</Button>
				<div>
					<h1 className="text-2xl font-bold">Register New Agent</h1>
					<p className="text-sm text-gray-500">Add a new sales agent to the system</p>
				</div>
			</div>

			<Form {...form}>
				<form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
					{/* Personal Information */}
					<Card>
						<CardHeader>
							<CardTitle className="flex items-center gap-2">
								<User className="h-5 w-5 text-blue-600" />
								Personal Information
							</CardTitle>
						</CardHeader>
						<CardContent>
							<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
								<FormField
									control={form.control}
									name="FirstName"
									render={({ field }) => (
										<FormItem>
											<FormLabel>First Name *</FormLabel>
											<FormControl>
												<Input placeholder="Enter first name" {...field} />
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>

								<FormField
									control={form.control}
									name="LastName"
									render={({ field }) => (
										<FormItem>
											<FormLabel>Last Name *</FormLabel>
											<FormControl>
												<Input placeholder="Enter last name" {...field} />
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>

								<FormField
									control={form.control}
									name="Msisdn"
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
									name="EmailAddress"
									render={({ field }) => (
										<FormItem>
											<FormLabel>Email Address *</FormLabel>
											<FormControl>
												<Input
													type="email"
													placeholder="Enter email address"
													{...field}
												/>
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>

								<FormField
									control={form.control}
									name="Role"
									render={({ field }) => (
										<FormItem>
											<FormLabel>Agent Type *</FormLabel>
											<Select
												onValueChange={field.onChange}
												value={field.value}
											>
												<FormControl>
													<SelectTrigger>
														<SelectValue placeholder="Select agent type" />
													</SelectTrigger>
												</FormControl>
												<SelectContent>
													<SelectItem value="SUPERAGENT">
														Super Agent
													</SelectItem>
													<SelectItem value="SALESAGENT">
														Sales Agent
													</SelectItem>
												</SelectContent>
											</Select>
											<FormMessage />
										</FormItem>
									)}
								/>

								<FormField
									control={form.control}
									name="Distributor"
									render={({ field }) => (
										<FormItem>
											<FormLabel>Distributor (Optional)</FormLabel>
											<FormControl>
												<Input placeholder="Enter distributor" {...field} />
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>
							</div>
						</CardContent>
					</Card>

					{/* Business Information */}
					<Card>
						<CardHeader>
							<CardTitle className="flex items-center gap-2">
								<Building2 className="h-5 w-5 text-blue-600" />
								Business Information
							</CardTitle>
						</CardHeader>
						<CardContent>
							<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
								<FormField
									control={form.control}
									name="BusinessName"
									render={({ field }) => (
										<FormItem>
											<FormLabel>Business Name *</FormLabel>
											<FormControl>
												<Input
													placeholder="Enter business name"
													{...field}
												/>
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>

								<FormField
									control={form.control}
									name="TinNumber"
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
							</div>
						</CardContent>
					</Card>

					{/* Location Information */}
					<Card>
						<CardHeader>
							<CardTitle className="flex items-center gap-2">
								<MapPin className="h-5 w-5 text-blue-600" />
								Location Information
							</CardTitle>
						</CardHeader>
						<CardContent>
							<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
								<FormField
									control={form.control}
									name="Location.District"
									render={({ field }) => (
										<FormItem>
											<FormLabel>District *</FormLabel>
											<FormControl>
												<Input placeholder="Enter district" {...field} />
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>

								<FormField
									control={form.control}
									name="Location.County"
									render={({ field }) => (
										<FormItem>
											<FormLabel>County (Optional)</FormLabel>
											<FormControl>
												<Input placeholder="Enter county" {...field} />
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>

								<FormField
									control={form.control}
									name="Location.Subcounty"
									render={({ field }) => (
										<FormItem>
											<FormLabel>Subcounty (Optional)</FormLabel>
											<FormControl>
												<Input placeholder="Enter subcounty" {...field} />
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>

								<FormField
									control={form.control}
									name="Location.Parish"
									render={({ field }) => (
										<FormItem>
											<FormLabel>Parish *</FormLabel>
											<FormControl>
												<Input placeholder="Enter parish" {...field} />
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>

								<FormField
									control={form.control}
									name="Location.Village"
									render={({ field }) => (
										<FormItem>
											<FormLabel>Village *</FormLabel>
											<FormControl>
												<Input placeholder="Enter village" {...field} />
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
								Upload Documents
							</CardTitle>
							<p className="text-sm text-gray-500">
								Upload required documents for agent registration
							</p>
						</CardHeader>
						<CardContent>
							<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
								<FormField
									control={form.control}
									name="TradingLicence"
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
												/>
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>

								<FormField
									control={form.control}
									name="LCLetter"
									render={({ field: { value, onChange, ...field } }) => (
										<FormItem>
											<FormLabel>LC Letter</FormLabel>
											<FormControl>
												<FileUpload
													{...field}
													value={value}
													onChange={(file) => onChange(file || undefined)}
													accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
													maxSize={10 * 1024 * 1024}
												/>
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>

								<FormField
									control={form.control}
									name="SiteVisitReport"
									render={({ field: { value, onChange, ...field } }) => (
										<FormItem>
											<FormLabel>Site Visit Report</FormLabel>
											<FormControl>
												<FileUpload
													{...field}
													value={value}
													onChange={(file) => onChange(file || undefined)}
													accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
													maxSize={10 * 1024 * 1024}
												/>
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>

								<FormField
									control={form.control}
									name="FingerPrint"
									render={({ field: { value, onChange, ...field } }) => (
										<FormItem>
											<FormLabel>Fingerprint</FormLabel>
											<FormControl>
												<FileUpload
													{...field}
													value={value}
													onChange={(file) => onChange(file || undefined)}
													accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
													maxSize={10 * 1024 * 1024}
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
						<Button type="button" variant="outline" onClick={() => navigate("/agents")}>
							Cancel
						</Button>
						<Button
							type="submit"
							disabled={createAgent.isPending}
							className="min-w-[120px]"
						>
							{createAgent.isPending ? (
								<>
									<Upload className="h-4 w-4 mr-2 animate-spin" />
									Creating...
								</>
							) : (
								"Create Agent"
							)}
						</Button>
					</div>
				</form>
			</Form>
		</div>
	);
}
