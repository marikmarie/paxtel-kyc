import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useAdmins } from "@/hooks/useAdmins";
import {
	ArrowLeft,
	Mail,
	Phone,
	Shield,
	User,
	UserCheck,
	Calendar,
	Clock,
	AlertCircle,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";

interface InfoItemProps {
	label: string;
	value: string | undefined | null;
	icon?: React.ComponentType<{ className?: string }>;
	className?: string;
}

interface StatusBadgeProps {
	status: string | undefined;
}

interface SectionProps {
	title: string;
	icon?: React.ComponentType<{ className?: string }>;
	children: React.ReactNode;
	className?: string;
}

const InfoItem = ({ label, value, icon: Icon, className = "" }: InfoItemProps) => (
	<div
		className={`group flex items-start gap-3 p-4 rounded-xl bg-gradient-to-br from-gray-50/80 to-white hover:from-white hover:to-gray-50/50 border border-gray-100/50 hover:border-primary/20 hover:shadow-sm transition-all duration-300 ${className}`}
		style={{
			transform: "translateZ(0)",
			backfaceVisibility: "hidden",
		}}
	>
		{Icon && (
			<div className="flex-shrink-0 p-2 rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10 group-hover:from-primary/20 group-hover:to-secondary/20 transition-all duration-300">
				<Icon
					className="w-4 h-4 text-primary group-hover:text-primary/80 transition-colors duration-300"
					aria-hidden="true"
				/>
			</div>
		)}
		<div className="min-w-0 flex-1">
			<dt className="text-sm font-medium text-gray-600 mb-1 group-hover:text-gray-700 transition-colors duration-300">
				{label}
			</dt>
			<dd className="text-sm text-gray-900 font-semibold break-words group-hover:text-gray-950 transition-colors duration-300">
				{value || <span className="text-gray-400 italic font-normal">Not provided</span>}
			</dd>
		</div>
	</div>
);

const StatusBadge = ({ status }: StatusBadgeProps) => {
	const isActive = status === "ACTIVE";

	return (
		<span
			className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold border transition-all duration-300 hover:scale-105 transform ${
				isActive
					? "bg-gradient-to-r from-emerald-50 to-green-50 text-emerald-700 border-emerald-200/60 shadow-emerald-100"
					: "bg-gradient-to-r from-red-50 to-rose-50 text-red-700 border-red-200/60 shadow-red-100"
			} shadow-sm hover:shadow-md`}
		>
			<Shield className="w-4 h-4 animate-pulse" aria-hidden="true" />
			{status || "Unknown"}
		</span>
	);
};

const Section = ({ title, icon: Icon, children, className = "" }: SectionProps) => (
	<section
		className={`bg-white rounded-2xl shadow-sm border border-gray-100/50 overflow-hidden hover:shadow-lg transition-all duration-500 hover:border-gray-200/60 ${className}`}
		role="region"
		aria-labelledby={`section-${title.replace(/\s+/g, "-").toLowerCase()}`}
	>
		<header className="px-6 py-5 border-b border-gray-100/50 bg-gradient-to-r from-gray-50/50 via-white to-gray-50/50">
			<h2
				id={`section-${title.replace(/\s+/g, "-").toLowerCase()}`}
				className="text-lg font-bold text-gray-900 flex items-center gap-3"
			>
				{Icon && (
					<div className="p-2 rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10">
						<Icon className="w-5 h-5 text-primary" aria-hidden="true" />
					</div>
				)}
				{title}
			</h2>
		</header>
		<div className="p-6">{children}</div>
	</section>
);

export default function AdminDetails() {
	const { id } = useParams();
	const { admin, isLoadingAdmin } = useAdmins(Number(id));

	if (isLoadingAdmin) {
		return (
			<div className="space-y-6 animate-pulse">
				<div className="flex justify-between items-center">
					<Skeleton className="h-8 w-64 rounded-xl" />
					<Skeleton className="h-10 w-32 rounded-xl" />
				</div>
				<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
					{Array(4)
						.fill(0)
						.map((_, index) => (
							<Skeleton key={index} className="h-24 w-full rounded-xl" />
						))}
				</div>
				<div className="grid gap-6 md:grid-cols-2">
					<Skeleton className="h-64 w-full rounded-2xl" />
					<Skeleton className="h-64 w-full rounded-2xl" />
				</div>
			</div>
		);
	}

	if (!admin) {
		return (
			<div className="flex items-center justify-center h-96">
				<div className="text-center animate-fade-in">
					<div className="p-6 rounded-full bg-red-50 w-fit mx-auto mb-6">
						<AlertCircle className="w-16 h-16 text-red-500" />
					</div>
					<h2 className="text-2xl font-bold text-gray-900 mb-3">Admin Not Found</h2>
					<p className="text-gray-600 max-w-md">
						The admin you're looking for doesn't exist or has been removed.
					</p>
					<Button asChild className="mt-6 bg-primary hover:bg-primary/90">
						<Link to="/admins">
							<ArrowLeft className="h-4 w-4 mr-2" />
							Back to Admins
						</Link>
					</Button>
				</div>
			</div>
		);
	}

	return (
		<div className="space-y-8 animate-fade-in">
			{/* Header */}
			<header className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-6 p-6 bg-gradient-to-r from-primary/5 via-white to-secondary/5 rounded-2xl border border-primary/10 shadow-sm">
				<div className="space-y-4">
					<h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
						{admin.firstName} {admin.lastName}
					</h1>
					<div className="flex items-center gap-4 flex-wrap">
						<StatusBadge status={admin.status} />
						<span className="text-sm font-medium text-gray-600 flex items-center gap-2 px-3 py-1.5 bg-white rounded-full border border-gray-200/60 shadow-sm">
							<Shield className="w-4 h-4 text-primary" aria-hidden="true" />
							Admin ID: {admin.id}
						</span>
					</div>
				</div>
				<Button
					asChild
					variant="outline"
					className="border-primary/20 text-primary hover:bg-primary/5"
				>
					<Link to="/admins">
						<ArrowLeft className="h-4 w-4 mr-2" />
						Back to Admins
					</Link>
				</Button>
			</header>

			{/* Stats Cards */}
			<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
				<Card className="bg-white border border-gray-100/50 hover:border-primary/20 hover:shadow-lg transition-all duration-300">
					<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
						<CardTitle className="text-sm font-medium text-gray-600">Status</CardTitle>
						<Shield className="h-4 w-4 text-primary" />
					</CardHeader>
					<CardContent>
						<StatusBadge status={admin.status} />
					</CardContent>
				</Card>
			</div>

			{/* Admin Information */}
			<div className="grid gap-6 md:grid-cols-2">
				<Section title="Personal Information" icon={User}>
					<div className="space-y-4">
						<InfoItem
							label="Full Name"
							value={`${admin.firstName} ${admin.lastName}`}
							icon={User}
						/>
						<InfoItem label="Email Address" value={admin.emailAddress} icon={Mail} />
						<InfoItem label="Phone Number" value={admin.msisdn} icon={Phone} />
					</div>
				</Section>

				<Section title="Account Information" icon={UserCheck}>
					<div className="space-y-4">
						<InfoItem label="Admin ID" value={admin.id?.toString()} icon={Shield} />
						<InfoItem
							label="Created At"
							value={new Date(admin.createdAt).toLocaleDateString()}
							icon={Calendar}
						/>
						<InfoItem label="Account Status" value={admin.status} icon={Clock} />
					</div>
				</Section>
			</div>

			<style>{`
				@keyframes fade-in {
					from {
						opacity: 0;
						transform: translateY(20px);
					}
					to {
						opacity: 1;
						transform: translateY(0);
					}
				}

				.animate-fade-in {
					animation: fade-in 0.6s ease-out;
				}
			`}</style>
		</div>
	);
}
