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
import { motion } from "framer-motion";
import { FaLock, FaSpinner } from "react-icons/fa";
import useRequest from "@/hooks/useRequest";
import { useLocation } from "react-router-dom";

const passwordSchema = z
	.object({
		password: z
			.string()
			.min(8, "Password must be at least 8 characters")
			.regex(/[A-Z]/, "Password must contain at least one uppercase letter")
			.regex(/[a-z]/, "Password must contain at least one lowercase letter")
			.regex(/[0-9]/, "Password must contain at least one number"),
		confirmPassword: z.string(),
	})
	.refine((data) => data.password === data.confirmPassword, {
		message: "Passwords do not match",
		path: ["confirmPassword"],
	});

export default function CreatePassword() {
	const navigate = useNavigate();
	const location = useLocation();
	const request = useRequest();
	const [isLoading, setIsLoading] = useState(false);

	const role = location.state?.role || "admin";

	const form = useForm({
		resolver: zodResolver(passwordSchema),
		defaultValues: {
			password: "",
			confirmPassword: "",
		},
	});

	const onSubmit = async () => {
		setIsLoading(true);
		try {
			await request.post("/api/register", {
				...form.getValues(),
				role,
			});
			navigate("/signin");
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
									<FaLock className="h-6 w-6 text-primary" />
								</div>
							</div>
							<h1 className="text-2xl font-bold text-foreground mb-2 group-hover:text-foreground/90">
								Paxtel Telecom
							</h1>
						</Link>
					</div>

					<CardHeader className="space-y-1">
						<CardTitle className="text-2xl text-center">Create Password</CardTitle>
						<CardDescription className="text-center">
							Set a secure password for your {role} account
						</CardDescription>
					</CardHeader>

					<CardContent>
						<Form {...form}>
							<form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-6">
								<div className="grid gap-4">
									<FormField
										control={form.control}
										name="password"
										render={({ field }) => (
											<FormItem>
												<FormLabel>Password</FormLabel>
												<div className="relative">
													<FaLock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
													<FormControl>
														<Input
															type="password"
															placeholder="Create a secure password"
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
										name="confirmPassword"
										render={({ field }) => (
											<FormItem>
												<FormLabel>Confirm Password</FormLabel>
												<div className="relative">
													<FaLock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
													<FormControl>
														<Input
															type="password"
															placeholder="Confirm your password"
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
											"Create Account"
										)}
									</Button>
								</div>
							</form>
						</Form>
					</CardContent>

					<div className="text-center text-sm text-muted-foreground">
						<Link
							to="/create-account"
							className="underline underline-offset-4 hover:text-primary"
						>
							Go back
						</Link>
					</div>
				</motion.div>
			</div>
		</div>
	);
}
