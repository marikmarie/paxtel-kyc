import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "sonner";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { motion } from "framer-motion";
import { FaUser, FaSpinner } from "react-icons/fa";
import { Phone, Mail, User } from "lucide-react";
import useRequest from "@/hooks/useRequest";
import { UserRole } from "@/app/slices/auth";

const formSchema = z.object({
	msisdn: z.string().min(10, "Phone number must be at least 10 digits"),
	firstName: z.string().min(2, "First name must be at least 2 characters"),
	lastName: z.string().min(2, "Last name must be at least 2 characters"),
	emailAddress: z.string().email("Please enter a valid email address"),
	role: z.enum(["admin", "distributor"]),
});

export default function CreateAccount() {
	const navigate = useNavigate();
	const request = useRequest();
	const [isLoading, setIsLoading] = useState(false);

	const form = useForm({
		resolver: zodResolver(formSchema),
		defaultValues: {
			msisdn: "",
			firstName: "",
			lastName: "",
			emailAddress: "",
			role: "admin" as UserRole,
		},
	});

	const onSubmit = async () => {
		setIsLoading(true);
		try {
			await request.post("/api/accounts", form.getValues());
			navigate("/create-password");
		} catch (error) {
			toast.error("Error creating account", {
				// @ts-ignore
				description: error.response?.data?.error?.message || "Please try again",
			});
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<div className="min-h-screen bg-background flex items-center justify-center p-4">
			<div className="absolute inset-0 -z-10 bg-[radial-gradient(45rem_50rem_at_top,theme(colors.indigo.100),white)] dark:bg-[radial-gradient(45rem_50rem_at_top,theme(colors.indigo.900),theme(colors.background))]" />

			<div className="w-full max-w-md">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5 }}
					className="flex flex-col gap-6"
				>
					<div className="text-center mb-4">
						<Link to="/" className="inline-block group">
							<div className="flex justify-center mb-4">
								<div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
									<FaUser className="h-6 w-6 text-primary" />
								</div>
							</div>
							<h1 className="text-2xl font-bold text-foreground mb-2 group-hover:text-foreground/90">
								Paxtel Telecom
							</h1>
						</Link>
					</div>

					<CardHeader className="space-y-1">
						<CardTitle className="text-2xl text-center">Create Account</CardTitle>
						<CardDescription className="text-center">
							Register as a new admin or distributor for KYC and SIM card registration
						</CardDescription>
					</CardHeader>

					<CardContent>
						<Form {...form}>
							<form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-6">
								<div className="grid gap-4">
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
														<SelectTrigger>
															<SelectValue placeholder="Select your role" />
														</SelectTrigger>
													</FormControl>
													<SelectContent>
														<SelectItem value="admin">Admin</SelectItem>
														<SelectItem value="distributor">
															Distributor
														</SelectItem>
													</SelectContent>
												</Select>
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
												<div className="relative">
													<Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
													<FormControl>
														<Input
															type="tel"
															placeholder="Enter your phone number"
															className="pl-9"
															{...field}
														/>
													</FormControl>
												</div>
												<FormMessage />
											</FormItem>
										)}
									/>

									<FormField
										control={form.control}
										name="firstName"
										render={({ field }) => (
											<FormItem>
												<FormLabel>First Name</FormLabel>
												<div className="relative">
													<User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
													<FormControl>
														<Input
															placeholder="Enter your first name"
															className="pl-9"
															{...field}
														/>
													</FormControl>
												</div>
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
												<div className="relative">
													<User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
													<FormControl>
														<Input
															placeholder="Enter your last name"
															className="pl-9"
															{...field}
														/>
													</FormControl>
												</div>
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
												<div className="relative">
													<Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
													<FormControl>
														<Input
															type="email"
															placeholder="Enter your email address"
															className="pl-9"
															{...field}
														/>
													</FormControl>
												</div>
												<FormMessage />
											</FormItem>
										)}
									/>

									<Button type="submit" className="w-full" disabled={isLoading}>
										{isLoading ? (
											<FaSpinner className="mr-2 h-4 w-4 animate-spin" />
										) : (
											"Continue"
										)}
									</Button>
								</div>
							</form>
						</Form>
					</CardContent>

					<div className="text-center text-sm text-muted-foreground">
						Already have an account?{" "}
						<Link
							to="/signin"
							className="underline underline-offset-4 hover:text-primary"
						>
							Sign in
						</Link>
					</div>
				</motion.div>
			</div>
		</div>
	);
}
