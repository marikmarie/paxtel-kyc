import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { representativeFormSchema, RepresentativeFormData } from "@/schemas/company.schema";
import { useCompanies } from "@/hooks/useCompanies";
import { useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function RepresentativeForm() {
	const { id } = useParams<{ id: string }>();
	const { addRepresentative, isAddingRepresentative } = useCompanies();

	const form = useForm<RepresentativeFormData>({
		resolver: zodResolver(representativeFormSchema),
		defaultValues: {
			firstName: "",
			lastName: "",
			msisdn: "",
			emailAddress: "",
			position: "",
			nin: "",
		},
	});

	const onSubmit = async (data: RepresentativeFormData) => {
		if (!id) return;
		try {
			await addRepresentative({ id: parseInt(id), data });
			form.reset();
		} catch (error) {
			console.error("Error adding representative:", error);
		}
	};

	return (
		<Card>
			<CardHeader>
				<CardTitle>Add Company Representative</CardTitle>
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
											<Input placeholder="Enter first name" {...field} />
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
											<Input placeholder="Enter last name" {...field} />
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
											<Input placeholder="Enter phone number" {...field} />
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
											<Input placeholder="Enter email address" {...field} />
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>

							<FormField
								control={form.control}
								name="position"
								render={({ field }) => (
									<FormItem>
										<FormLabel>Position</FormLabel>
										<FormControl>
											<Input placeholder="Enter position" {...field} />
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
						</div>

						<div className="flex justify-end">
							<Button type="submit" disabled={isAddingRepresentative}>
								{isAddingRepresentative ? "Adding..." : "Add Representative"}
							</Button>
						</div>
					</form>
				</Form>
			</CardContent>
		</Card>
	);
}
