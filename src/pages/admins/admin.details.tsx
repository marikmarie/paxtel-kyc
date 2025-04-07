import { useParams } from "react-router-dom";
import { useAdmins } from "@/hooks/useAdmins";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, User, Mail, Phone, Shield } from "lucide-react";
import { Link } from "react-router-dom";

export default function AdminDetails() {
	const { id } = useParams();
	const { admin, isLoadingAdmin } = useAdmins(Number(id));

	if (isLoadingAdmin) {
		return (
			<div className="space-y-6 p-6">
				<Skeleton className="h-8 w-48" />
				<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
					{Array(4)
						.fill(0)
						.map((_, index) => (
							<Skeleton key={index} className="h-24 w-full" />
						))}
				</div>
				<Skeleton className="h-[400px] w-full" />
			</div>
		);
	}

	if (!admin) {
		return (
			<div className="flex flex-col items-center justify-center h-[50vh] space-y-4">
				<Shield className="h-12 w-12 text-gray-400" />
				<h2 className="text-2xl font-semibold">Admin not found</h2>
				<p className="text-gray-500">The admin you're looking for doesn't exist.</p>
				<Button asChild>
					<Link to="/admins">
						<ArrowLeft className="h-4 w-4 mr-2" />
						Back to Admins
					</Link>
				</Button>
			</div>
		);
	}

	return (
		<div className="space-y-6 p-6">
			{/* Header */}
			<div className="flex items-center justify-between">
				<div>
					<h1 className="text-2xl font-bold">Admin Details</h1>
					<p className="text-sm text-gray-500">View and manage admin information</p>
				</div>
				<Button asChild variant="outline">
					<Link to="/admins">
						<ArrowLeft className="h-4 w-4 mr-2" />
						Back to Admins
					</Link>
				</Button>
			</div>

			{/* Stats Cards */}
			<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
				<Card>
					<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
						<CardTitle className="text-sm font-medium">Status</CardTitle>
						<Shield className="h-4 w-4 text-gray-500" />
					</CardHeader>
					<CardContent>
						<Badge
							variant="outline"
							className={
								admin.status === "ACTIVE"
									? "bg-green-50 border-green-200 text-green-700"
									: "bg-red-50 border-red-200 text-red-700"
							}
						>
							{admin.status}
						</Badge>
					</CardContent>
				</Card>
			</div>

			{/* Admin Information */}
			<div className="grid gap-4 md:grid-cols-2">
				<Card>
					<CardHeader>
						<CardTitle>Personal Information</CardTitle>
					</CardHeader>
					<CardContent className="space-y-4">
						<div className="flex items-center space-x-4">
							<User className="h-5 w-5 text-gray-500" />
							<div>
								<p className="text-sm text-gray-500">Name</p>
								<p className="font-medium">
									{admin.firstName} {admin.lastName}
								</p>
							</div>
						</div>
						<div className="flex items-center space-x-4">
							<Mail className="h-5 w-5 text-gray-500" />
							<div>
								<p className="text-sm text-gray-500">Email</p>
								<p className="font-medium">{admin.emailAddress}</p>
							</div>
						</div>
						<div className="flex items-center space-x-4">
							<Phone className="h-5 w-5 text-gray-500" />
							<div>
								<p className="text-sm text-gray-500">Phone Number</p>
								<p className="font-medium">{admin.msisdn}</p>
							</div>
						</div>
					</CardContent>
				</Card>

				<Card>
					<CardHeader>
						<CardTitle>Account Information</CardTitle>
					</CardHeader>
					<CardContent className="space-y-4">
						<div>
							<p className="text-sm text-gray-500">Admin ID</p>
							<p className="font-medium">{admin.id}</p>
						</div>
						<div>
							<p className="text-sm text-gray-500">Created At</p>
							<p className="font-medium">
								{new Date(admin.createdAt).toLocaleDateString()}
							</p>
						</div>
					</CardContent>
				</Card>
			</div>
		</div>
	);
}
