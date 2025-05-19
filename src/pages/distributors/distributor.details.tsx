import { useParams, Link } from "react-router-dom";
import { useDistributors } from "@/hooks/useDistributors";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
	ArrowLeft,
	User,
	Mail,
	Phone,
	Building,
	FileText,
	Calendar,
	MapPin,
	File,
	Download,
	CheckCircle,
	XCircle,
	BarChart,
} from "lucide-react";
import { format } from "date-fns";
import { toast } from "sonner";

export default function DistributorDetails() {
	const { id } = useParams();
	const {
		distributor,
		isLoadingDistributor,
		distributorReport,
		isLoadingReport,
		toggleDistributorStatus,
		isTogglingStatus,
	} = useDistributors(id);

	const handleToggleStatus = (action: "activate" | "deactivate") => {
		if (!distributor?.id) return;

		toggleDistributorStatus(
			{ id: distributor.id, action },
			{
				onSuccess: () => {
					toast.success(
						`Distributor ${
							action === "activate" ? "activated" : "deactivated"
						} successfully`
					);
				},
			}
		);
	};

	if (isLoadingDistributor) {
		return (
			<div className="space-y-6 p-6">
				<div className="flex items-center gap-4">
					<Skeleton className="h-8 w-8 rounded-full" />
					<Skeleton className="h-8 w-32" />
				</div>
				<div className="grid gap-4 md:grid-cols-2">
					<Skeleton className="h-32" />
					<Skeleton className="h-32" />
				</div>
				<div className="grid gap-4 md:grid-cols-2">
					<Skeleton className="h-48" />
					<Skeleton className="h-48" />
				</div>
			</div>
		);
	}

	if (!distributor) {
		return (
			<div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
				<h2 className="text-2xl font-bold">Distributor not found</h2>
				<p className="text-gray-500">The distributor you're looking for doesn't exist.</p>
				<Button asChild>
					<Link to="/distributors">
						<ArrowLeft className="h-4 w-4 mr-2" />
						Back to Distributors
					</Link>
				</Button>
			</div>
		);
	}

	return (
		<div className="space-y-6 p-6">
			{/* Header */}
			<div className="flex items-center justify-between">
				<div className="flex items-center gap-4">
					<Button variant="ghost" size="icon" asChild>
						<Link to="/distributors">
							<ArrowLeft className="h-4 w-4" />
						</Link>
					</Button>
					<div>
						<h1 className="text-2xl font-bold">
							{distributor.firstName} {distributor.lastName}
						</h1>
						<p className="text-sm text-gray-500">Distributor Details</p>
					</div>
				</div>

				<div className="flex gap-2">
					<Button
						variant="outline"
						onClick={() => handleToggleStatus("activate")}
						disabled={isTogglingStatus}
					>
						<CheckCircle className="h-4 w-4 mr-2" />
						Activate
					</Button>
					<Button
						variant="outline"
						className="text-destructive"
						onClick={() => handleToggleStatus("deactivate")}
						disabled={isTogglingStatus}
					>
						<XCircle className="h-4 w-4 mr-2" />
						Deactivate
					</Button>
				</div>
			</div>

			<div className="grid gap-6 md:grid-cols-2">
				{/* Personal Information */}
				<Card>
					<CardHeader>
						<CardTitle className="text-lg">Personal Information</CardTitle>
					</CardHeader>
					<CardContent className="space-y-4">
						<div className="flex items-center gap-2">
							<User className="h-4 w-4 text-gray-500" />
							<div>
								<p className="text-sm text-gray-500">Name</p>
								<p className="font-medium">
									{distributor.firstName} {distributor.lastName}
								</p>
							</div>
						</div>
						<div className="flex items-center gap-2">
							<Mail className="h-4 w-4 text-gray-500" />
							<div>
								<p className="text-sm text-gray-500">Email</p>
								<p className="font-medium">{distributor.emailAddress}</p>
							</div>
						</div>
						<div className="flex items-center gap-2">
							<Phone className="h-4 w-4 text-gray-500" />
							<div>
								<p className="text-sm text-gray-500">Phone</p>
								<p className="font-medium">{distributor.msisdn}</p>
							</div>
						</div>
						<div className="flex items-center gap-2">
							<FileText className="h-4 w-4 text-gray-500" />
							<div>
								<p className="text-sm text-gray-500">ID Number</p>
								<p className="font-medium">{distributor.idNumber}</p>
							</div>
						</div>
					</CardContent>
				</Card>

				{/* Business Information */}
				<Card>
					<CardHeader>
						<CardTitle className="text-lg">Business Information</CardTitle>
					</CardHeader>
					<CardContent className="space-y-4">
						<div className="flex items-center gap-2">
							<Building className="h-4 w-4 text-gray-500" />
							<div>
								<p className="text-sm text-gray-500">Business Name</p>
								<p className="font-medium">{distributor.businessName || "-"}</p>
							</div>
						</div>
						<div className="flex items-center gap-2">
							<FileText className="h-4 w-4 text-gray-500" />
							<div>
								<p className="text-sm text-gray-500">TIN Number</p>
								<p className="font-medium">{distributor.tinNumber || "-"}</p>
							</div>
						</div>
						<div className="flex items-center gap-2">
							<Calendar className="h-4 w-4 text-gray-500" />
							<div>
								<p className="text-sm text-gray-500">Created At</p>
								<p className="font-medium">
									{format(new Date(distributor.createdAt), "MMM d, yyyy")}
								</p>
							</div>
						</div>
					</CardContent>
				</Card>

				{/* Location Information */}
				<Card>
					<CardHeader>
						<CardTitle className="text-lg">Location Information</CardTitle>
					</CardHeader>
					<CardContent className="space-y-4">
						<div className="flex items-center gap-2">
							<MapPin className="h-4 w-4 text-gray-500" />
							<div>
								<p className="text-sm text-gray-500">District</p>
								<p className="font-medium">
									{distributor.location.district || "-"}
								</p>
							</div>
						</div>
						<div className="flex items-center gap-2">
							<MapPin className="h-4 w-4 text-gray-500" />
							<div>
								<p className="text-sm text-gray-500">County</p>
								<p className="font-medium">{distributor.location.county || "-"}</p>
							</div>
						</div>
						<div className="flex items-center gap-2">
							<MapPin className="h-4 w-4 text-gray-500" />
							<div>
								<p className="text-sm text-gray-500">Subcounty</p>
								<p className="font-medium">
									{distributor.location.subcounty || "-"}
								</p>
							</div>
						</div>
						<div className="flex items-center gap-2">
							<MapPin className="h-4 w-4 text-gray-500" />
							<div>
								<p className="text-sm text-gray-500">Parish</p>
								<p className="font-medium">{distributor.location.parish || "-"}</p>
							</div>
						</div>
						<div className="flex items-center gap-2">
							<MapPin className="h-4 w-4 text-gray-500" />
							<div>
								<p className="text-sm text-gray-500">Village</p>
								<p className="font-medium">{distributor.location.village || "-"}</p>
							</div>
						</div>
					</CardContent>
				</Card>

				{/* Documents */}
				<Card>
					<CardHeader>
						<CardTitle className="text-lg">Documents</CardTitle>
					</CardHeader>
					<CardContent className="space-y-4">
						{Object.entries(distributor.documents).map(([key, value]) => (
							<div key={key} className="flex items-center justify-between gap-2">
								<div className="flex items-center gap-2">
									<File className="h-4 w-4 text-gray-500" />
									<div>
										<p className="text-sm text-gray-500">
											{key.replace(/([A-Z])/g, " $1").trim()}
										</p>
										<p className="text-xs text-gray-400">
											{value.split(".").pop()?.toUpperCase()}
										</p>
									</div>
								</div>
								<Button variant="outline" size="sm" asChild>
									<a href={value} target="_blank" rel="noopener noreferrer">
										<Download className="h-4 w-4 mr-2" />
										Download
									</a>
								</Button>
							</div>
						))}
					</CardContent>
				</Card>

				{/* Report Section */}
				<Card className="md:col-span-2">
					<CardHeader>
						<CardTitle className="flex items-center">
							<BarChart className="h-5 w-5 mr-2" />
							Distributor Report Data
						</CardTitle>
					</CardHeader>
					<CardContent>
						{isLoadingReport ? (
							<div className="space-y-4">
								<Skeleton className="h-8 w-full" />
								<Skeleton className="h-8 w-3/4" />
								<Skeleton className="h-8 w-1/2" />
							</div>
						) : distributorReport?.data ? (
							<div className="grid gap-4 md:grid-cols-3">
								{Object.entries(distributorReport.data).map(([key, value]) => (
									<div key={key} className="p-4 border rounded-lg">
										<p className="text-sm text-gray-500">
											{key.replace(/([A-Z])/g, " $1").trim()}
										</p>
										<p className="text-xl font-bold">
											{value as unknown as string}
										</p>
									</div>
								))}
							</div>
						) : (
							<p className="text-gray-500">
								No report data available for this distributor.
							</p>
						)}
					</CardContent>
					<CardFooter className="border-t pt-4">
						<Button variant="outline" asChild>
							<a
								href={`/api/v1/distributors/report/${distributor.id}/download`}
								target="_blank"
								rel="noopener noreferrer"
							>
								<Download className="h-4 w-4 mr-2" />
								Download Full Report
							</a>
						</Button>
					</CardFooter>
				</Card>
			</div>
		</div>
	);
}
