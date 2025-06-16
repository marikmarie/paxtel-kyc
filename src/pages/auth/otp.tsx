import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";
import {
	InputOTP,
	InputOTPGroup,
	InputOTPSeparator,
	InputOTPSlot,
} from "@/components/ui/input-otp";
import { useAuth } from "@/hooks/useAuth";
import { zodResolver } from "@hookform/resolvers/zod";
import { Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { FaSpinner } from "react-icons/fa";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { z } from "zod";

const phoneSchema = z.object({
	phone: z.string().min(10, "Phone number must be at least 10 digits"),
});

const otpSchema = z.object({
	phone: z.string().min(10, "Phone number must be at least 10 digits"),
	otp: z.string().length(6, "OTP must be 6 digits"),
});

export default function OtpVerification() {
	const navigate = useNavigate();
	const location = useLocation();
	const { getOtp, verifyOtp } = useAuth();
	const [otpSent, setOtpSent] = useState(false);
	const [_, setResendDisabled] = useState(false);
	const [timeLeft, setTimeLeft] = useState(0);

	const role = location.state?.role || "admin";

	const form = useForm({
		resolver: zodResolver(otpSent ? otpSchema : phoneSchema),
		defaultValues: { phone: "", otp: "" },
	});

	useEffect(() => {
		if (timeLeft > 0) {
			const timerId = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
			return () => clearTimeout(timerId);
		} else if (timeLeft === 0) {
			setResendDisabled(false);
		}
	}, [timeLeft]);

	const requestOtp = async () => {
		const phoneValue = form.getValues("phone");
		if (!phoneValue || phoneValue.length < 10) {
			form.setError("phone", { message: "Valid phone number required" });
			return;
		}
		getOtp.mutate(
			{ msisdn: phoneValue },
			{
				onSuccess: () => {
					setOtpSent(true);
					setResendDisabled(true);
					setTimeLeft(30);
					toast.success("OTP sent successfully");
				},
				onError: () => toast.error("Failed to send OTP"),
			}
		);
	};

	const verifyOtpHandler = async (data: { phone: any; otp: any }) => {
		verifyOtp.mutate(
			{ msisdn: data.phone, otp: data.otp },
			{
				onSuccess: () => {
					toast.success("Phone number verified successfully");
					navigate("/password");
				},
				onError: () => toast.error("OTP verification failed"),
			}
		);
	};

	return (
		<div className="min-h-screen flex items-center justify-center p-4">
			<div className="w-full max-w-xs">
				<Card className="shadow-none p-4">
					<div className="text-center">
						<div className="inline-block">
							<img src="/logo-light.png" alt="Paxtel Telecom" className="w-22 h-12" />
						</div>
					</div>

					<CardHeader>
						<CardTitle className="text-2xl text-center">Phone Verification</CardTitle>
						<CardDescription className="text-center">
							{otpSent
								? "Enter the OTP sent to your phone"
								: `Verify your phone number to continue as ${role}`}
						</CardDescription>
					</CardHeader>

					<CardContent>
						<Form {...form}>
							<form
								onSubmit={form.handleSubmit(verifyOtpHandler)}
								className="grid gap-6"
							>
								<FormField
									control={form.control}
									name="phone"
									render={({ field }) => (
										<FormItem>
											<FormLabel>Phone Number</FormLabel>
											<div className="relative">
												<Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2" />
												<FormControl>
													<input
														type="tel"
														placeholder="Enter your phone number"
														className="pl-9 w-full border rounded-md p-2"
														disabled={otpSent}
														{...field}
													/>
												</FormControl>
											</div>
											<FormMessage />
										</FormItem>
									)}
								/>

								{otpSent && (
									<FormField
										control={form.control}
										name="otp"
										render={({ field }) => (
											<FormItem>
												<FormLabel>OTP Code</FormLabel>
												<FormControl>
													<InputOTP maxLength={6} {...field}>
														<InputOTPGroup>
															{[...Array(3)].map((_, i) => (
																<InputOTPSlot key={i} index={i} />
															))}
														</InputOTPGroup>
														<InputOTPSeparator />
														<InputOTPGroup>
															{[...Array(3)].map((_, i) => (
																<InputOTPSlot
																	key={i + 3}
																	index={i + 3}
																/>
															))}
														</InputOTPGroup>
													</InputOTP>
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>
								)}

								<Button
									type="button"
									onClick={requestOtp}
									disabled={getOtp.isPending || otpSent}
								>
									{getOtp.isPending ? (
										<FaSpinner className="animate-spin" />
									) : (
										"Send OTP"
									)}
								</Button>

								{otpSent && (
									<Button type="submit" disabled={verifyOtp.isPending}>
										{verifyOtp.isPending ? (
											<FaSpinner className="animate-spin" />
										) : (
											"Verify"
										)}
									</Button>
								)}
							</form>
						</Form>
					</CardContent>
				</Card>
			</div>
		</div>
	);
}
