import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
	reserveNumbersSchema,
	batchActivationSchema,
	ReserveNumbersData,
	BatchActivationData,
} from "@/schemas/company.schema";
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
import { useState } from "react";

export default function NumbersForm() {
	const { id } = useParams<{ id: string }>();
	const {
		reserveNumbers,
		batchActivation,
		isReservingNumbers,
		isBatchActivating,
		checkIccidRange,
	} = useCompanies();
	const [isRangeAvailable, setIsRangeAvailable] = useState<boolean | null>(null);

	const reserveForm = useForm<ReserveNumbersData>({
		resolver: zodResolver(reserveNumbersSchema),
		defaultValues: {
			rangeStart: "",
			rangeEnd: "",
			numberOfMsisdns: 0,
		},
	});

	const batchForm = useForm<{ items: BatchActivationData }>({
		resolver: zodResolver(z.object({ items: batchActivationSchema })),
		defaultValues: {
			items: [{ contact: "", iccid: "", imsi: "" }],
		},
	});

	const handleCheckRange = async () => {
		const startRange = reserveForm.getValues("rangeStart");
		const endRange = reserveForm.getValues("rangeEnd");
		if (!startRange || !endRange) return;

		try {
			const result = await checkIccidRange(startRange, endRange);
			setIsRangeAvailable(result.available);
		} catch (error) {
			console.error("Error checking range:", error);
		}
	};

	const onReserveSubmit = async (data: ReserveNumbersData) => {
		if (!id) return;
		try {
			await reserveNumbers({ id: parseInt(id), data });
			reserveForm.reset();
		} catch (error) {
			console.error("Error reserving numbers:", error);
		}
	};

	const onBatchSubmit = async (data: { items: BatchActivationData }) => {
		if (!id) return;
		try {
			await batchActivation({ id: parseInt(id), data: data.items });
			batchForm.reset();
		} catch (error) {
			console.error("Error batch activating:", error);
		}
	};

	return (
		<div className="space-y-6">
			<Card>
				<CardHeader>
					<CardTitle>Reserve Numbers</CardTitle>
				</CardHeader>
				<CardContent>
					<Form {...reserveForm}>
						<form
							onSubmit={reserveForm.handleSubmit(onReserveSubmit)}
							className="space-y-6"
						>
							<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
								<FormField
									control={reserveForm.control}
									name="rangeStart"
									render={({ field }) => (
										<FormItem>
											<FormLabel>Start Range</FormLabel>
											<FormControl>
												<Input placeholder="Enter start range" {...field} />
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>

								<FormField
									control={reserveForm.control}
									name="rangeEnd"
									render={({ field }) => (
										<FormItem>
											<FormLabel>End Range</FormLabel>
											<FormControl>
												<Input placeholder="Enter end range" {...field} />
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>

								<FormField
									control={reserveForm.control}
									name="numberOfMsisdns"
									render={({ field }) => (
										<FormItem>
											<FormLabel>Number of MSISDNs</FormLabel>
											<FormControl>
												<Input
													type="number"
													placeholder="Enter number of MSISDNs"
													{...field}
													onChange={(e) =>
														field.onChange(parseInt(e.target.value))
													}
												/>
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>
							</div>

							<div className="flex justify-between items-center">
								<Button
									type="button"
									variant="outline"
									onClick={handleCheckRange}
									disabled={isReservingNumbers}
								>
									Check Range Availability
								</Button>
								{isRangeAvailable !== null && (
									<span
										className={`text-sm ${
											isRangeAvailable ? "text-green-600" : "text-red-600"
										}`}
									>
										{isRangeAvailable
											? "Range is available"
											: "Range is not available"}
									</span>
								)}
								<Button type="submit" disabled={isReservingNumbers}>
									{isReservingNumbers ? "Reserving..." : "Reserve Numbers"}
								</Button>
							</div>
						</form>
					</Form>
				</CardContent>
			</Card>

			<Card>
				<CardHeader>
					<CardTitle>Batch Activation</CardTitle>
				</CardHeader>
				<CardContent>
					<Form {...batchForm}>
						<form
							onSubmit={batchForm.handleSubmit(onBatchSubmit)}
							className="space-y-6"
						>
							{batchForm.watch("items").map((_, index) => (
								<div key={index} className="grid grid-cols-1 md:grid-cols-3 gap-6">
									<FormField
										control={batchForm.control}
										name={`items.${index}.contact`}
										render={({ field }) => (
											<FormItem>
												<FormLabel>Contact</FormLabel>
												<FormControl>
													<Input placeholder="Enter contact" {...field} />
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>

									<FormField
										control={batchForm.control}
										name={`items.${index}.iccid`}
										render={({ field }) => (
											<FormItem>
												<FormLabel>ICCID</FormLabel>
												<FormControl>
													<Input placeholder="Enter ICCID" {...field} />
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>

									<FormField
										control={batchForm.control}
										name={`items.${index}.imsi`}
										render={({ field }) => (
											<FormItem>
												<FormLabel>IMSI</FormLabel>
												<FormControl>
													<Input placeholder="Enter IMSI" {...field} />
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>
								</div>
							))}

							<div className="flex justify-between">
								<Button
									type="button"
									variant="outline"
									onClick={() =>
										batchForm.setValue("items", [
											...batchForm.getValues("items"),
											{ contact: "", iccid: "", imsi: "" },
										])
									}
								>
									Add Another
								</Button>
								<Button type="submit" disabled={isBatchActivating}>
									{isBatchActivating ? "Activating..." : "Activate Numbers"}
								</Button>
							</div>
						</form>
					</Form>
				</CardContent>
			</Card>
		</div>
	);
}
