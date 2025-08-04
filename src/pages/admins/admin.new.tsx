import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { useAdmins } from "@/hooks/useAdmins";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, Phone, User, Shield, ArrowLeft, PlusCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { z } from "zod";

const adminFormSchema = z.object({
	firstName: z.string().min(1, "First name is required"),
	lastName: z.string().min(1, "Last name is required"),
	msisdn: z.string().regex(/[0-9]/, "Should be a valid MSISDN"),
	emailAddress: z.string().email("Invalid email address"),
	role: z.enum(["ADMIN", "SUPER_ADMIN"], {
		required_error: "Please select a role",
	}),
});

type AdminFormData = z.infer<typeof adminFormSchema>;

// Section component for form sections
interface SectionProps {
	title: string;
	icon?: React.ComponentType<{ className?: string }>;
	children: React.ReactNode;
	className?: string;
}

const Section = ({ title, icon: Icon, children, className = "" }: SectionProps) => (
	<Card className={`overflow-hidden border-gray-200/60 rounded-2xl shadow-sm ${className}`}>
		<CardHeader className="pb-4 bg-gradient-to-r from-gray-50 to-gray-100/50 border-b border-gray-100/50">
			<CardTitle className="text-lg font-semibold text-gray-700 flex items-center">
				{Icon && <Icon className="w-5 h-5 mr-2 text-primary" />}
				{title}
			</CardTitle>
		</CardHeader>
		<CardContent className="p-6">{children}</CardContent>
	</Card>
);

export default function AddNewAdmin() {
	const navigate = useNavigate();
	const { createAdmin } = useAdmins();

	const form = useForm<AdminFormData>({
		resolver: zodResolver(adminFormSchema),
		defaultValues: {
			firstName: "",
			lastName: "",
			msisdn: "",
			emailAddress: "",
			role: "ADMIN",
		},
	});

	const onSubmit = async (data: AdminFormData) => {
		try {
			await createAdmin.mutateAsync(data);
			toast.success("Admin created successfully");
			navigate("/admins");
		} catch (error) {
			console.error("Error creating admin:", error);
		}
	};

	return (
		<div className="space-y-8 animate-fade-in">
			{/* Header Section */}
			<header className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-6 p-6 bg-gradient-to-r from-primary/5 via-white to-secondary/5 rounded-2xl border border-primary/10 shadow-sm">
				<div className="flex items-center gap-4">
					<Button variant="ghost" size="icon" asChild className="rounded-xl">
						<Link to="/admins">
							<ArrowLeft className="h-4 w-4" />
						</Link>
					</Button>
					<div className="space-y-2">
						<div className="flex items-center gap-3">
							<div className="p-2 rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10">
								<PlusCircle className="h-6 w-6 text-primary" />
							</div>
							<h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
								Add New Administrator
							</h1>
						</div>
						<p className="text-gray-600">Create a new system administrator account</p>
					</div>
				</div>
			</header>

			{/* Form */}
			<Form {...form}>
				<form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
					{/* Personal Information */}
					<Section title="Personal Information" icon={User}>
						<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
							<FormField
								control={form.control}
								name="firstName"
								render={({ field }) => (
									<FormItem>
										<FormLabel className="text-sm font-medium text-gray-700">
											First Name
										</FormLabel>
										<FormControl>
											<div className="relative">
												<User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
												<Input
													placeholder="Enter first name"
													className="pl-10 rounded-xl border-gray-200/60 focus:border-primary/30 focus:ring-primary/20"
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
								name="lastName"
								render={({ field }) => (
									<FormItem>
										<FormLabel className="text-sm font-medium text-gray-700">
											Last Name
										</FormLabel>
										<FormControl>
											<div className="relative">
												<User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
												<Input
													placeholder="Enter last name"
													className="pl-10 rounded-xl border-gray-200/60 focus:border-primary/30 focus:ring-primary/20"
													{...field}
												/>
											</div>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
						</div>
					</Section>

					{/* Contact Information */}
					<Section title="Contact Information" icon={Mail}>
						<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
							<FormField
								control={form.control}
								name="emailAddress"
								render={({ field }) => (
									<FormItem>
										<FormLabel className="text-sm font-medium text-gray-700">
											Email Address
										</FormLabel>
										<FormControl>
											<div className="relative">
												<Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
												<Input
													type="email"
													placeholder="Enter email address"
													className="pl-10 rounded-xl border-gray-200/60 focus:border-primary/30 focus:ring-primary/20"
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
								name="msisdn"
								render={({ field }) => (
									<FormItem>
										<FormLabel className="text-sm font-medium text-gray-700">
											Phone Number
										</FormLabel>
										<FormControl>
											<div className="relative">
												<Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
												<Input
													placeholder="Enter phone number"
													className="pl-10 rounded-xl border-gray-200/60 focus:border-primary/30 focus:ring-primary/20"
													{...field}
												/>
											</div>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
						</div>
					</Section>

					{/* Role & Permissions */}
					<Section title="Role & Permissions" icon={Shield}>
						<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
							<FormField
								control={form.control}
								name="role"
								render={({ field }) => (
									<FormItem>
										<FormLabel className="text-sm font-medium text-gray-700">
											Administrator Role
										</FormLabel>
										<Select
											onValueChange={field.onChange}
											defaultValue={field.value}
										>
											<FormControl>
												<div className="relative">
													<Shield className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 z-10" />
													<SelectTrigger className="pl-10 rounded-xl border-gray-200/60 focus:border-primary/30 focus:ring-primary/20">
														<SelectValue placeholder="Select a role" />
													</SelectTrigger>
												</div>
											</FormControl>
											<SelectContent>
												<SelectItem value="ADMIN">Admin</SelectItem>
												<SelectItem value="SUPER_ADMIN">
													Super Admin
												</SelectItem>
											</SelectContent>
										</Select>
										<FormMessage />
									</FormItem>
								)}
							/>
						</div>
					</Section>

					{/* Action Buttons */}
					<div className="flex justify-end gap-4 pt-6">
						<Button
							type="button"
							variant="outline"
							onClick={() => navigate("/admins")}
							className="rounded-xl border-gray-200/60 hover:border-gray-300/60 transition-all duration-300"
						>
							Cancel
						</Button>
						<Button
							type="submit"
							disabled={createAdmin.isPending}
							className="rounded-xl bg-primary hover:bg-primary/90 shadow-sm"
						>
							{createAdmin.isPending ? "Creating..." : "Create Administrator"}
						</Button>
					</div>
				</form>
			</Form>
		</div>
	);
}

// CSS animations
const styles = `
@keyframes fade-in {
	from {
		opacity: 0;
		transform: translateY(10px);
	}
	to {
		opacity: 1;
		transform: translateY(0);
	}
}

.animate-fade-in {
	animation: fade-in 0.5s ease-out;
}
`;

// Inject styles
if (typeof document !== "undefined") {
	const styleSheet = document.createElement("style");
	styleSheet.textContent = styles;
	document.head.appendChild(styleSheet);
}
