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
import { useCompanies } from "@/hooks/useCompanies";
import { RepresentativeFormData, representativeFormSchema } from "@/schemas/company.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useParams } from "react-router-dom";

interface RepresentativeFormProps {
	onSuccess?: () => void;
}

export default function RepresentativeForm({ onSuccess }: RepresentativeFormProps) {
	const { id } = useParams<{ id: string }>();
	const companyId = id ? parseInt(id) : undefined;
	const { addRepresentative, isAddingRepresentative } = useCompanies(companyId);

	const form = useForm<RepresentativeFormData>({
		resolver: zodResolver(representativeFormSchema),
		defaultValues: {
			firstName: "",
			lastName: "",
			MSISDN: "",
			EmailAddress: "",
			position: "",
			idType: "National ID",
			idNumber: "",
			nationality: "",
		},
	});

	const onSubmit = (data: RepresentativeFormData) => {
		if (!companyId) return;
		try {
			addRepresentative({ id: companyId, data });
			form.reset();
			onSuccess?.();
		} catch (error) {
			console.error("Error adding representative:", error);
		}
	};

	return (
		<Form {...form}>
			<form className="space-y-6">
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
						name="MSISDN"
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
						name="EmailAddress"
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
						name="idNumber"
						render={({ field }) => (
							<FormItem>
								<FormLabel>National ID Number</FormLabel>
								<FormControl>
									<Input placeholder="Enter ID number" {...field} />
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>
				</div>

				<div className="flex justify-end">
					<Button
						onClick={() => onSubmit(form.getValues())}
						disabled={isAddingRepresentative}
					>
						{isAddingRepresentative ? "Adding..." : "Add Representative"}
					</Button>
				</div>
			</form>
		</Form>
	);
}
