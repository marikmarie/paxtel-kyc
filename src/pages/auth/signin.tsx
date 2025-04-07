import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CardContent, CardHeader, CardDescription, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/useAuth";
import { motion } from "framer-motion";
import { FaSpinner } from "react-icons/fa";
import { Phone } from "lucide-react";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";

type UserRole = "admin" | "distributor";

export default function Signin() {
	const navigate = useNavigate();
	const { login } = useAuth();
	const [credentials, setCredentials] = useState({
		phone: "",
		password: "",
		role: "admin" as UserRole,
	});

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();

		await login.mutateAsync({
			msisdn: credentials.phone,
			password: credentials.password,
		});
		navigate("/");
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
					<div className="text-center">
						<Link to="#" className="inline-block">
							<img src="/logo.png" alt="Paxtel Telecom" className="w-22 h-12" />
						</Link>
					</div>

					<CardHeader className="space-y-1">
						<CardTitle className="text-2xl text-center">Welcome Back</CardTitle>
						<CardDescription className="text-center">
							Sign in to access the KYC and SIM card registration system
						</CardDescription>
					</CardHeader>
					<CardContent>
						<form onSubmit={handleSubmit} className="grid gap-6">
							<div className="relative">
								<div className="absolute inset-0 flex items-center">
									<span className="w-full border-t" />
								</div>
								<div className="relative flex justify-center text-xs uppercase">
									<span className="bg-background px-2 text-muted-foreground">
										Login credentials
									</span>
								</div>
							</div>

							<div className="grid gap-4">
								<div className="grid gap-2">
									<Label>Role</Label>
									<Select
										value={credentials.role}
										onValueChange={(value: UserRole) =>
											setCredentials((prev) => ({
												...prev,
												role: value,
											}))
										}
									>
										<SelectTrigger>
											<SelectValue placeholder="Select your role" />
										</SelectTrigger>
										<SelectContent>
											<SelectItem value="admin">Admin</SelectItem>
											<SelectItem value="distributor">Distributor</SelectItem>
										</SelectContent>
									</Select>
								</div>

								<div className="grid gap-2">
									<Label>Phone</Label>
									<div className="relative">
										<Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
										<Input
											type="tel"
											value={credentials.phone}
											onChange={(e) =>
												setCredentials((prev) => ({
													...prev,
													phone: e.target.value,
												}))
											}
											className="pl-9"
											placeholder="Enter your phone number"
											required
										/>
									</div>
								</div>

								<div className="grid gap-2">
									<Label>Password</Label>
									<Input
										type="password"
										value={credentials.password}
										onChange={(e) =>
											setCredentials((prev) => ({
												...prev,
												password: e.target.value,
											}))
										}
										className="pl-9"
										placeholder="Enter your password"
										required
									/>
								</div>

								<Button type="submit" className="w-full" disabled={login.isPending}>
									{login.isPending ? (
										<FaSpinner className="mr-2 h-4 w-4 animate-spin" />
									) : (
										"Sign In"
									)}
								</Button>
							</div>
						</form>
					</CardContent>

					<div className="text-center text-sm text-muted-foreground">
						Don't have an account?{" "}
						<Link
							to="/signup"
							className="underline underline-offset-4 hover:text-primary"
						>
							Sign up
						</Link>
					</div>
				</motion.div>
			</div>
		</div>
	);
}
