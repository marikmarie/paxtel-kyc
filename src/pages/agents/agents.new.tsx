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
});

type AgentFormData = z.infer<typeof agentFormSchema>;

interface SectionProps {
	title: string;
	icon?: React.ComponentType<{ className?: string }>;
	children: React.ReactNode;
	className?: string;
}

const Section = ({ title, icon: Icon, children, className = "" }: SectionProps) => (
	<section
		className={`bg-white rounded-2xl shadow-sm border border-gray-100/50 overflow-hidden hover:shadow-lg transition-all duration-500 hover:border-gray-200/60 ${className}`}
		role="region"
		aria-labelledby={`section-${title.replace(/\s+/g, "-").toLowerCase()}`}
	>
		<header className="px-6 py-5 border-b border-gray-100/50 bg-gradient-to-r from-gray-50/50 via-white to-gray-50/50">
			<h2
				id={`section-${title.replace(/\s+/g, "-").toLowerCase()}`}
				className="text-lg font-bold text-gray-900 flex items-center gap-3"
			>
				{Icon && (
					<div className="p-2 rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10">
						<Icon className="w-5 h-5 text-primary" aria-hidden="true" />
					</div>
				)}
				{title}
			</h2>
		</header>
		<div className="p-6">{children}</div>
	</section>
);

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
		<div className="space-y-8 animate-fade-in">
			{/* Header */}
			<header className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-6 p-6 bg-gradient-to-r from-primary/5 via-white to-secondary/5 rounded-2xl border border-primary/10 shadow-sm">
				<div className="flex items-center gap-4">
					<Button
						variant="ghost"
						size="icon"
						onClick={() => navigate("/agents")}
						className="rounded-xl hover:bg-primary/10 transition-all duration-300"
					>
						<ArrowLeft className="h-4 w-4" />
					</Button>
					<div className="space-y-2">
						<h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
							Register New Agent
						</h1>
						<p className="text-gray-600 font-medium">
							Add a new sales agent to the system
						</p>
					</div>
				</div>
			</header>

			<Form {...form}>
				<form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
					{/* Personal Information */}
					<Section title="Personal Information" icon={User}>
						<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
							<FormField
								control={form.control}
								name="FirstName"
								render={({ field }) => (
									<FormItem>
										<FormLabel className="text-sm font-semibold text-gray-700">
											First Name *
										</FormLabel>
										<FormControl>
											<Input
												placeholder="Enter first name"
												{...field}
												className="rounded-xl border-gray-200/60 focus:border-primary/30 focus:ring-primary/20 transition-all duration-300"
											/>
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
										<FormLabel className="text-sm font-semibold text-gray-700">
											Last Name *
										</FormLabel>
										<FormControl>
											<Input
												placeholder="Enter last name"
												{...field}
												className="rounded-xl border-gray-200/60 focus:border-primary/30 focus:ring-primary/20 transition-all duration-300"
											/>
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
										<FormLabel className="text-sm font-semibold text-gray-700">
											Phone Number *
										</FormLabel>
										<FormControl>
											<div className="relative">
												<Phone className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
												<Input
													placeholder="Enter phone number"
													className="pl-10 rounded-xl border-gray-200/60 focus:border-primary/30 focus:ring-primary/20 transition-all duration-300"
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
										<FormLabel className="text-sm font-semibold text-gray-700">
											Email Address *
										</FormLabel>
										<FormControl>
											<Input
												type="email"
												placeholder="Enter email address"
												{...field}
												className="rounded-xl border-gray-200/60 focus:border-primary/30 focus:ring-primary/20 transition-all duration-300"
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
										<FormLabel className="text-sm font-semibold text-gray-700">
											Agent Type *
										</FormLabel>
										<Select onValueChange={field.onChange} value={field.value}>
											<FormControl>
												<SelectTrigger className="rounded-xl border-gray-200/60 focus:border-primary/30 focus:ring-primary/20 transition-all duration-300">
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
						</div>
					</Section>

					{/* Business Information */}
					<Section title="Business Information" icon={Building2}>
						<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
							<FormField
								control={form.control}
								name="BusinessName"
								render={({ field }) => (
									<FormItem>
										<FormLabel className="text-sm font-semibold text-gray-700">
											Business Name *
										</FormLabel>
										<FormControl>
											<Input
												placeholder="Enter business name"
												{...field}
												className="rounded-xl border-gray-200/60 focus:border-primary/30 focus:ring-primary/20 transition-all duration-300"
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
										<FormLabel className="text-sm font-semibold text-gray-700">
											TIN Number *
										</FormLabel>
										<FormControl>
											<Input
												placeholder="Enter TIN number"
												{...field}
												className="rounded-xl border-gray-200/60 focus:border-primary/30 focus:ring-primary/20 transition-all duration-300"
											/>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
						</div>
					</Section>

					{/* Location Information */}
					<Section title="Location Information" icon={MapPin}>
						<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
							<FormField
								control={form.control}
								name="Location.District"
								render={({ field }) => (
									<FormItem>
										<FormLabel className="text-sm font-semibold text-gray-700">
											District *
										</FormLabel>
										<FormControl>
											<Input
												placeholder="Enter district"
												{...field}
												className="rounded-xl border-gray-200/60 focus:border-primary/30 focus:ring-primary/20 transition-all duration-300"
											/>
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
										<FormLabel className="text-sm font-semibold text-gray-700">
											County (Optional)
										</FormLabel>
										<FormControl>
											<Input
												placeholder="Enter county"
												{...field}
												className="rounded-xl border-gray-200/60 focus:border-primary/30 focus:ring-primary/20 transition-all duration-300"
											/>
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
										<FormLabel className="text-sm font-semibold text-gray-700">
											Subcounty (Optional)
										</FormLabel>
										<FormControl>
											<Input
												placeholder="Enter subcounty"
												{...field}
												className="rounded-xl border-gray-200/60 focus:border-primary/30 focus:ring-primary/20 transition-all duration-300"
											/>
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
										<FormLabel className="text-sm font-semibold text-gray-700">
											Parish *
										</FormLabel>
										<FormControl>
											<Input
												placeholder="Enter parish"
												{...field}
												className="rounded-xl border-gray-200/60 focus:border-primary/30 focus:ring-primary/20 transition-all duration-300"
											/>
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
										<FormLabel className="text-sm font-semibold text-gray-700">
											Village *
										</FormLabel>
										<FormControl>
											<Input
												placeholder="Enter village"
												{...field}
												className="rounded-xl border-gray-200/60 focus:border-primary/30 focus:ring-primary/20 transition-all duration-300"
											/>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
						</div>
					</Section>

					{/* Documents Upload */}
					<Section title="Upload Documents" icon={FileText}>
						<p className="text-sm text-gray-600 mb-6">
							Upload required documents for agent registration
						</p>
						<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
							<FormField
								control={form.control}
								name="LCLetter"
								render={({ field: { value, onChange, ...field } }) => (
									<FormItem>
										<FormLabel className="text-sm font-semibold text-gray-700">
											LC Letter
										</FormLabel>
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
										<FormLabel className="text-sm font-semibold text-gray-700">
											Site Visit Report
										</FormLabel>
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
								name="TradingLicence"
								render={({ field: { value, onChange, ...field } }) => (
									<FormItem>
										<FormLabel className="text-sm font-semibold text-gray-700">
											Trading License
										</FormLabel>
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
					</Section>

					<Separator className="my-8" />

					{/* Form Actions */}
					<div className="flex justify-end gap-4">
						<Button
							type="button"
							variant="outline"
							onClick={() => navigate("/agents")}
							className="rounded-xl border-gray-200/60 hover:border-primary/30 hover:bg-primary/5 transition-all duration-300"
						>
							Cancel
						</Button>
						<Button
							type="submit"
							disabled={createAgent.isPending}
							className="min-w-[120px] rounded-xl bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary/80 text-white transition-all duration-300 hover:scale-105 shadow-sm hover:shadow-md"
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
