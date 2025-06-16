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
import { Mail, Phone, Shield, User } from "lucide-react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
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
			toast.error("Failed to create admin");
		}
	};

	return (
		<div className="space-y-6">
			<Card>
				<CardHeader>
					<CardTitle>Register New Admin</CardTitle>
				</CardHeader>
				<CardContent>
					<Form {...form}>
						<form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
							<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
								<FormField
									control={form.control}
									name="firstName"
									render={({ field }) => (
										<FormItem>
											<FormLabel>First Name</FormLabel>
											<FormControl>
												<div className="relative">
													<User className="absolute left-2 top-2.5 h-4 w-4 text-gray-500" />
													<Input
														placeholder="Enter first name"
														className="pl-8"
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
											<FormLabel>Last Name</FormLabel>
											<FormControl>
												<div className="relative">
													<User className="absolute left-2 top-2.5 h-4 w-4 text-gray-500" />
													<Input
														placeholder="Enter last name"
														className="pl-8"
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
											<FormLabel>Phone Number</FormLabel>
											<FormControl>
												<div className="relative">
													<Phone className="absolute left-2 top-2.5 h-4 w-4 text-gray-500" />
													<Input
														placeholder="Enter phone number"
														className="pl-8"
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
									name="emailAddress"
									render={({ field }) => (
										<FormItem>
											<FormLabel>Email Address</FormLabel>
											<FormControl>
												<div className="relative">
													<Mail className="absolute left-2 top-2.5 h-4 w-4 text-gray-500" />
													<Input
														type="email"
														placeholder="Enter email address"
														className="pl-8"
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
									name="role"
									render={({ field }) => (
										<FormItem>
											<FormLabel>Role</FormLabel>
											<Select
												onValueChange={field.onChange}
												defaultValue={field.value}
											>
												<FormControl>
													<SelectTrigger className="pl-8">
														<Shield className="absolute left-2 top-2.5 h-4 w-4 text-gray-500" />
														<SelectValue placeholder="Select a role" />
													</SelectTrigger>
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

							<div className="flex justify-end gap-4">
								<Button
									type="button"
									variant="outline"
									onClick={() => navigate("/admins")}
								>
									Cancel
								</Button>
								<Button type="submit" disabled={createAdmin.isPending}>
									{createAdmin.isPending ? "Creating..." : "Create Admin"}
								</Button>
							</div>
						</form>
					</Form>
				</CardContent>
			</Card>
		</div>
	);
}
