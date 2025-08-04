import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable } from "@/components/ui/data-table";
import { Skeleton } from "@/components/ui/skeleton";
import { useHandlerInformation } from "@/hooks/useHandlers";
import { format } from "date-fns";
import {
	ArrowLeft,
	CircleCheckIcon,
	CircleXIcon,
	Mail,
	Phone,
	User,
	Users,
	Calendar,
	TrendingUp,
	UserCheck,
	UserX,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { handlerSubscriberColumns } from "../agents/cols";

// InfoItem component definition
const InfoItem = ({
	label,
	value,
	icon: Icon,
}: {
	label: string;
	value: string | number | null | undefined;
	icon?: any;
}) => (
	<div className="flex items-center space-x-3 p-4 bg-white/50 backdrop-blur-sm rounded-xl border border-gray-200/60">
		{Icon && <Icon className="h-5 w-5 text-primary/60" />}
		<div className="flex-1 min-w-0">
			<p className="text-sm font-medium text-gray-600 mb-1">{label}</p>
			<p className="text-base font-semibold text-gray-900 truncate">{value || "N/A"}</p>
		</div>
	</div>
);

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
			<div className="space-y-8 animate-fade-in">
				<div className="flex items-center gap-4">
					<Skeleton className="h-8 w-8 rounded-full" />
					<Skeleton className="h-8 w-32" />
				</div>
				<div className="grid gap-6 md:grid-cols-2">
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
				<Button onClick={() => navigate("-1")} className="rounded-xl">
					<ArrowLeft className="h-4 w-4 mr-2" />
					Back to Handlers
				</Button>
			</div>
		);
	}

	// Statistics cards configuration
	const statCards = [
		{
			title: "Total Subscribers",
			value: handlerReport?.total || 0,
			description: "All time",
			gradient: "from-blue-500/10 to-blue-600/10",
			iconBg: "from-blue-100 to-blue-200",
			textColor: "text-blue-600",
			icon: Users,
		},
		{
			title: "Today",
			value: handlerReport?.today || 0,
			description: "New today",
			gradient: "from-green-500/10 to-green-600/10",
			iconBg: "from-green-100 to-green-200",
			textColor: "text-green-600",
			icon: TrendingUp,
		},
		{
			title: "This Week",
			value: handlerReport?.thisWeek || 0,
			description: "This week",
			gradient: "from-purple-500/10 to-purple-600/10",
			iconBg: "from-purple-100 to-purple-200",
			textColor: "text-purple-600",
			icon: Calendar,
		},
		{
			title: "This Month",
			value: handlerReport?.thisMonth || 0,
			description: "This month",
			gradient: "from-emerald-500/10 to-emerald-600/10",
			iconBg: "from-emerald-100 to-emerald-200",
			textColor: "text-emerald-600",
			icon: UserCheck,
		},
		{
			title: "Deregistered",
			value: handlerReport?.deregistered || 0,
			description: "Total deregistered",
			gradient: "from-red-500/10 to-red-600/10",
			iconBg: "from-red-100 to-red-200",
			textColor: "text-red-600",
			icon: UserX,
		},
	];

	return (
		<div className="space-y-8 animate-fade-in">
			{/* Header Section */}
			<header className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-6 p-6 bg-gradient-to-r from-primary/5 via-white to-secondary/5 rounded-2xl border border-primary/10 shadow-sm">
				<div className="flex items-center gap-4">
					<Button
						variant="ghost"
						size="icon"
						onClick={() => navigate(-1)}
						className="rounded-xl"
					>
						<ArrowLeft className="h-4 w-4" />
					</Button>
					<div className="space-y-2">
						<div className="flex items-center gap-3">
							<div className="p-2 rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10">
								<User className="h-6 w-6 text-primary" />
							</div>
							<h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
								{handler.firstName} {handler.lastName}
							</h1>
							<Badge className={`${getStatusColor(handler.status)} rounded-full`}>
								{handler.status}
							</Badge>
						</div>
						<div className="flex items-center gap-4 flex-wrap">
							<span className="text-sm font-medium text-gray-600 flex items-center gap-2 px-3 py-1.5 bg-white rounded-full border border-gray-200/60 shadow-sm">
								<Mail className="w-4 h-4 text-primary" />
								{handler.emailAddress}
							</span>
							<span className="text-sm font-medium text-gray-600 flex items-center gap-2 px-3 py-1.5 bg-white rounded-full border border-gray-200/60 shadow-sm">
								<Phone className="w-4 h-4 text-primary" />
								{handler.msisdn}
							</span>
							<span className="text-sm font-medium text-gray-600 flex items-center gap-2 px-3 py-1.5 bg-white rounded-full border border-gray-200/60 shadow-sm">
								<Calendar className="w-4 h-4 text-primary" />
								Joined{" "}
								{handler.createdAt
									? format(new Date(handler.createdAt), "MMM d, yyyy")
									: "N/A"}
							</span>
						</div>
					</div>
				</div>

				<div className="flex flex-wrap gap-3">
					<Button
						variant="outline"
						onClick={() => activateHandler(Number(id))}
						disabled={isActivatingHandler || handler.status?.toLowerCase() === "active"}
						className="rounded-xl border-gray-200/60 hover:border-green-300 hover:bg-green-50 transition-all duration-300"
					>
						<CircleCheckIcon className="w-4 h-4 mr-2" />
						{isActivatingHandler ? "Activating..." : "Activate"}
					</Button>
					<Button
						variant="outline"
						onClick={() => deactivateHandler(Number(id))}
						disabled={
							isDeactivatingHandler ||
							handler.status?.toLowerCase() === "inactive" ||
							handler.status?.toLowerCase() === "deactivated"
						}
						className="rounded-xl border-gray-200/60 hover:border-red-300 hover:bg-red-50 transition-all duration-300"
					>
						<CircleXIcon className="w-4 h-4 mr-2" />
						{isDeactivatingHandler ? "Deactivating..." : "Deactivate"}
					</Button>
				</div>
			</header>

			{/* Performance Stats Cards */}
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
				{statCards.map((card, index) => (
					<Card
						key={index}
						className="overflow-hidden border-gray-200/60 hover:border-gray-300/60 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-500 hover:scale-105 group"
					>
						<CardHeader className="pb-3 flex flex-row items-center justify-between space-y-0 bg-gradient-to-r from-gray-50 to-gray-100/50 border-b border-gray-100/50">
							<CardTitle className="text-sm font-semibold text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
								{card.title}
							</CardTitle>
							<div
								className={`p-2 rounded-lg bg-gradient-to-br ${card.iconBg} group-hover:scale-110 transition-transform duration-300`}
							>
								<card.icon className={`h-5 w-5 ${card.textColor}`} />
							</div>
						</CardHeader>
						<CardContent className="pt-4 pb-4">
							<div className="space-y-1">
								<p
									className={`text-2xl font-bold ${card.textColor} group-hover:scale-105 transition-transform duration-300`}
								>
									{card.value}
								</p>
								<p className="text-xs text-gray-500">{card.description}</p>
							</div>
						</CardContent>
					</Card>
				))}
			</div>

			{/* Personal Information */}
			<Card className="overflow-hidden border-gray-200/60 rounded-2xl shadow-sm">
				<CardHeader className="pb-4 bg-gradient-to-r from-gray-50 to-gray-100/50 border-b border-gray-100/50">
					<CardTitle className="text-lg font-semibold text-gray-700 flex items-center">
						<User className="w-5 h-5 mr-2 text-primary" />
						Personal Information
					</CardTitle>
				</CardHeader>
				<CardContent className="p-6">
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
						<InfoItem
							label="Full Name"
							value={`${handler.firstName} ${handler.lastName}`}
							icon={User}
						/>
						<InfoItem label="Email Address" value={handler.emailAddress} icon={Mail} />
						<InfoItem label="Phone Number" value={handler.msisdn} icon={Phone} />
						<InfoItem label="Status" value={handler.status} />
						<InfoItem label="Role" value={handler.role} />
						<InfoItem
							label="Created"
							value={
								handler.createdAt
									? format(new Date(handler.createdAt), "MMM d, yyyy")
									: "N/A"
							}
							icon={Calendar}
						/>
					</div>
				</CardContent>
			</Card>

			{/* Subscribers Table */}
			<Card className="overflow-hidden border-gray-200/60 rounded-2xl shadow-sm">
				<CardHeader className="pb-4 bg-gradient-to-r from-gray-50 to-gray-100/50 border-b border-gray-100/50">
					<CardTitle className="text-lg font-semibold text-gray-700 flex items-center">
						<Users className="w-5 h-5 mr-2 text-primary" />
						Subscribers ({subscribers?.length || 0})
					</CardTitle>
				</CardHeader>
				<CardContent className="p-6">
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
						<div className="text-center py-16">
							<Users className="w-16 h-16 mx-auto text-gray-300 mb-4" />
							<h3 className="text-xl font-semibold text-gray-900 mb-2">
								No subscribers found
							</h3>
							<p className="text-gray-600 max-w-md mx-auto">
								This handler hasn't registered any subscribers yet. Subscribers will
								appear here once they are registered under this handler.
							</p>
						</div>
					)}
				</CardContent>
			</Card>
		</div>
	);
}

// CSS animations
const styles = `
@keyframes fade-in {
	from {
		opacity: 0;
		transform: translateY(10px);
	}
	to {
		opacity: 1;
		transform: translateY(0);
	}
}

@keyframes slide-down {
	from {
		opacity: 0;
		transform: translateY(-10px);
	}
	to {
		opacity: 1;
		transform: translateY(0);
	}
}

.animate-fade-in {
	animation: fade-in 0.5s ease-out;
}

.animate-slide-down {
	animation: slide-down 0.3s ease-out;
}
`;

// Inject styles
if (typeof document !== "undefined") {
	const styleSheet = document.createElement("style");
	styleSheet.textContent = styles;
	document.head.appendChild(styleSheet);
}
