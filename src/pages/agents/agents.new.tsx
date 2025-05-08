import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { useAgents } from "@/hooks/useAgents";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";
import { FileUpload } from "@/components/ui/file-upload";
import { Phone } from "lucide-react";
import { z } from "zod";
import { toast } from "sonner";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";

const agentFormSchema = z.object({
	FirstName: z.string().min(1, "First name is required"),
	LastName: z.string().min(1, "Last name is required"),
	MSISDN: z.string().regex(/[0-9]/, "Should be a valid MSISDN"),
	EmailAddress: z.string().email("Invalid email address"),
	BusinessName: z.string().min(1, "Business name is required"),
	TinNumber: z.string().min(1, "TIN number is required"),
	Distributor: z.string().optional(),
	District: z.string().min(1, "District is required"),
	Parish: z.string().min(1, "Parish is required"),
	Village: z.string().min(1, "Village is required"),
	nin: z.string().min(1, "NIN is required"),
	tradingLicense: z.instanceof(File).optional(),
	lcLetter: z.instanceof(File).optional(),
	siteVisitReport: z.instanceof(File).optional(),
	Role: z.enum(["SUPERAGENT", "SALESAGENT"], { required_error: "Agent type is required" }),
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
			MSISDN: "",
			EmailAddress: "",
			BusinessName: "",
			TinNumber: "",
			Distributor: "",
			District: "",
			Parish: "",
			Village: "",
			nin: "",
			Role: undefined,
		},
	});

	const onSubmit = async (data: AgentFormData) => {
		try {
			const formData = new FormData();

			Object.entries(data).forEach(([key, value]) => {
				if (value instanceof File) {
					formData.append(key, value);
				} else if (value !== undefined && value !== null) {
					formData.append(key, value.toString());
				}
			});

			formData.append("Location.District", data.District);
			formData.append("Location.Parish", data.Parish);
			formData.append("Location.Village", data.Village);

			await createAgent.mutateAsync(formData);
			toast.success("Agent created successfully");
			navigate("/agents");
		} catch (error) {
			toast.error("Failed to create agent");
			console.error("Error creating agent:", error);
		}
	};

	return (
		<div className="space-y-6 p-6">
			<Card>
				<CardHeader>
					<CardTitle>Register New Agent</CardTitle>
				</CardHeader>
				<CardContent>
					<Form {...form}>
						<form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
							<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
								<FormField
									control={form.control}
									name="FirstName"
									render={({ field }) => (
										<FormItem>
											<FormLabel>First Name</FormLabel>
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
											<FormLabel>Last Name</FormLabel>
											<FormControl>
												<Input placeholder="Enter last name" {...field} />
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>

								<FormField
									control={form.control}
									name="BusinessName"
									render={({ field }) => (
										<FormItem>
											<FormLabel>Business Name</FormLabel>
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
											<FormLabel>TIN Number</FormLabel>
											<FormControl>
												<Input placeholder="Enter TIN number" {...field} />
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>

								<FormField
									control={form.control}
									name="MSISDN"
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
									name="EmailAddress"
									render={({ field }) => (
										<FormItem>
											<FormLabel>Email Address</FormLabel>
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
									name="nin"
									render={({ field }) => (
										<FormItem>
											<FormLabel>National ID Number</FormLabel>
											<FormControl>
												<Input placeholder="Enter NIN" {...field} />
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>

								<FormField
									control={form.control}
									name="District"
									render={({ field }) => (
										<FormItem>
											<FormLabel>District</FormLabel>
											<FormControl>
												<Input placeholder="Enter district" {...field} />
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>

								<FormField
									control={form.control}
									name="Parish"
									render={({ field }) => (
										<FormItem>
											<FormLabel>Parish</FormLabel>
											<FormControl>
												<Input placeholder="Enter parish" {...field} />
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>

								<FormField
									control={form.control}
									name="Village"
									render={({ field }) => (
										<FormItem>
											<FormLabel>Village</FormLabel>
											<FormControl>
												<Input placeholder="Enter village" {...field} />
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
											<Select
												onValueChange={field.onChange}
												value={field.value}
												defaultValue={field.value}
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
							</div>

							<div className="space-y-4">
								<h3 className="text-lg font-medium">Upload Documents</h3>

								<div className="grid gap-4 md:grid-cols-3">
									<FormField
										control={form.control}
										name="tradingLicense"
										render={({ field: { value, onChange, ...field } }) => (
											<FormItem>
												<FormLabel>Trading License</FormLabel>
												<FormControl>
													<FileUpload
														{...field}
														value={value}
														onChange={(file) =>
															onChange(file || undefined)
														}
														accept=".pdf,.doc,.docx"
														maxSize={5 * 1024 * 1024}
													/>
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>

									<FormField
										control={form.control}
										name="lcLetter"
										render={({ field: { value, onChange, ...field } }) => (
											<FormItem>
												<FormLabel>LC Letter</FormLabel>
												<FormControl>
													<FileUpload
														{...field}
														value={value}
														onChange={(file) =>
															onChange(file || undefined)
														}
														accept=".pdf,.doc,.docx"
														maxSize={5 * 1024 * 1024}
													/>
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>

									<FormField
										control={form.control}
										name="siteVisitReport"
										render={({ field: { value, onChange, ...field } }) => (
											<FormItem>
												<FormLabel>Site Visit Report</FormLabel>
												<FormControl>
													<FileUpload
														{...field}
														value={value}
														onChange={(file) =>
															onChange(file || undefined)
														}
														accept=".pdf,.doc,.docx"
														maxSize={5 * 1024 * 1024}
													/>
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>
								</div>
							</div>

							<div className="flex justify-end gap-4">
								<Button
									type="button"
									variant="outline"
									onClick={() => navigate("/agents")}
								>
									Cancel
								</Button>
								<Button type="submit" disabled={createAgent.isPending}>
									{createAgent.isPending ? "Creating..." : "Create Agent"}
								</Button>
							</div>
						</form>
					</Form>
				</CardContent>
			</Card>
		</div>
	);
}
