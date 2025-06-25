import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable } from "@/components/ui/data-table";
import { Skeleton } from "@/components/ui/skeleton";
import { useHandlerInformation } from "@/hooks/useHandlers";
import { format } from "date-fns";
import { ArrowLeft, CircleCheckIcon, CircleXIcon, Mail, Phone, User, Users } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { handlerSubscriberColumns } from "../agents/cols";

export default function HandlerDetailsPage() {
	const { id } = useParams();
	const {
		handler: handlerResponse,
		isLoadingHandler,
		activateHandler,
		deactivateHandler,
		isActivatingHandler,
		isDeactivatingHandler,
	} = useHandlerInformation(id);
	const navigate = useNavigate();

	const handler = handlerResponse?.data.handler;
	const handlerReport = handlerResponse?.data.report;
	const subscribers = handlerResponse?.data.subscribers;

	function getStatusColor(status: string) {
		switch (status.toLowerCase()) {
			case "active":
				return "bg-green-100 text-green-800";
			case "pending":
				return "bg-yellow-100 text-yellow-800";
			case "inactive":
			case "deactivated":
				return "bg-red-100 text-red-800";
			default:
				return "bg-gray-100 text-gray-800";
		}
	}

	if (isLoadingHandler) {
		return (
			<div className="space-y-6">
				<div className="flex items-center gap-4">
					<Skeleton className="h-8 w-8 rounded-full" />
					<Skeleton className="h-8 w-32" />
				</div>
				<div className="grid gap-4 md:grid-cols-2">
					<Skeleton className="h-32" />
					<Skeleton className="h-32" />
				</div>
			</div>
		);
	}

	if (!handler) {
		return (
			<div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
				<h2 className="text-2xl font-bold">Handler not found</h2>
				<p className="text-gray-500">The handler you're looking for doesn't exist.</p>
				<Button onClick={() => navigate("-1")}>
					<ArrowLeft className="h-4 w-4 mr-2" />
					Back to Agents
				</Button>
			</div>
		);
	}

	return (
		<div className="space-y-6">
			<div className="flex items-center justify-between">
				<div className="flex items-center gap-4">
					<Button variant="ghost" size="icon" asChild>
						<Link to="/agents">
							<ArrowLeft className="h-4 w-4" />
						</Link>
					</Button>
					<div>
						<h1 className="text-2xl font-bold">
							{handler.firstName} {handler.lastName}
						</h1>
						<p className="text-sm text-gray-500">Handler Details and Performance</p>
					</div>
				</div>
				<div className="flex gap-2">
					<Button
						variant="outline"
						size="sm"
						className="flex items-center"
						onClick={() => activateHandler(Number(id))}
						disabled={isActivatingHandler || handler.status?.toLowerCase() === "active"}
					>
						<CircleCheckIcon className="w-4 h-4 mr-2" />
						{isActivatingHandler ? "Activating..." : "Activate"}
					</Button>
					<Button
						variant="destructive"
						size="sm"
						className="flex items-center"
						onClick={() => deactivateHandler(Number(id))}
						disabled={
							isDeactivatingHandler ||
							handler.status?.toLowerCase() === "inactive" ||
							handler.status?.toLowerCase() === "deactivated"
						}
					>
						<CircleXIcon className="w-4 h-4 mr-2" />
						{isDeactivatingHandler ? "Deactivating..." : "Deactivate"}
					</Button>
				</div>
			</div>

			<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
				<Card>
					<CardHeader className="pb-2">
						<CardTitle className="text-lg font-medium flex items-center">
							<User className="w-5 h-5 mr-2 text-blue-500" />
							Personal Information
						</CardTitle>
					</CardHeader>
					<CardContent>
						<div className="space-y-4">
							<div className="flex items-center">
								<span className="w-32 text-gray-500 font-medium">Full Name:</span>
								<span>
									{handler.firstName} {handler.lastName}
								</span>
							</div>
							<div className="flex items-center">
								<span className="w-32 text-gray-500 font-medium">Email:</span>
								<div className="flex items-center">
									<Mail className="w-4 h-4 mr-1 text-gray-500" />
									<span>{handler.emailAddress}</span>
								</div>
							</div>
							<div className="flex items-center">
								<span className="w-32 text-gray-500 font-medium">Phone:</span>
								<div className="flex items-center">
									<Phone className="w-4 h-4 mr-1 text-gray-500" />
									<span>{handler.msisdn}</span>
								</div>
							</div>
							<div className="flex items-center">
								<span className="w-32 text-gray-500 font-medium">Status:</span>
								<Badge className={getStatusColor(handler.status)}>
									{handler.status}
								</Badge>
							</div>
							<div className="flex items-center">
								<span className="w-32 text-gray-500 font-medium">Role:</span>
								<span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded text-sm">
									{handler.role}
								</span>
							</div>
							<div className="flex items-center">
								<span className="w-32 text-gray-500 font-medium">Created:</span>
								<span>
									{handler.createdAt
										? format(new Date(handler.createdAt), "MMM d, yyyy")
										: "N/A"}
								</span>
							</div>
						</div>
					</CardContent>
				</Card>

				<Card>
					<CardHeader className="pb-2">
						<CardTitle className="text-lg font-medium flex items-center">
							<Users className="w-5 h-5 mr-2 text-blue-500" />
							Performance Report
						</CardTitle>
					</CardHeader>
					<CardContent>
						{handlerReport ? (
							<div className="grid grid-cols-2 gap-4">
								<div className="space-y-1">
									<p className="text-sm text-muted-foreground">
										Total Subscribers
									</p>
									<p className="text-2xl font-bold">{handlerReport.total || 0}</p>
								</div>
								<div className="space-y-1">
									<p className="text-sm text-muted-foreground">Today</p>
									<p className="text-2xl font-bold">{handlerReport.today || 0}</p>
								</div>
								<div className="space-y-1">
									<p className="text-sm text-muted-foreground">This Week</p>
									<p className="text-2xl font-bold">
										{handlerReport.thisWeek || 0}
									</p>
								</div>
								<div className="space-y-1">
									<p className="text-sm text-muted-foreground">This Month</p>
									<p className="text-2xl font-bold">
										{handlerReport.thisMonth || 0}
									</p>
								</div>
								<div className="space-y-1">
									<p className="text-sm text-muted-foreground">Deregistered</p>
									<p className="text-2xl font-bold">
										{handlerReport.deregistered || 0}
									</p>
								</div>
							</div>
						) : (
							<p className="text-gray-500 italic">No performance data available</p>
						)}
					</CardContent>
				</Card>
			</div>

			<Card>
				<CardHeader className="pb-2">
					<CardTitle className="text-lg font-medium flex items-center">
						<Users className="w-5 h-5 mr-2 text-blue-500" />
						Subscribers
					</CardTitle>
				</CardHeader>
				<CardContent>
					{isLoadingHandler ? (
						<div className="space-y-4">
							<Skeleton className="h-12 w-full" />
							<Skeleton className="h-12 w-full" />
							<Skeleton className="h-12 w-full" />
						</div>
					) : subscribers && subscribers.length > 0 ? (
						<DataTable
							data={subscribers}
							columns={handlerSubscriberColumns}
							isLoading={isLoadingHandler}
						/>
					) : (
						<div className="text-center py-12 bg-gray-50 rounded-lg border border-dashed">
							<Users className="h-12 w-12 mx-auto text-gray-300" />
							<h3 className="mt-4 text-lg font-medium text-gray-900">
								No subscribers found
							</h3>
							<p className="mt-2 text-sm text-gray-500">
								This handler hasn't registered any subscribers yet.
							</p>
						</div>
					)}
				</CardContent>
			</Card>
		</div>
	);
}
