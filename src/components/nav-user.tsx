"use client";
import { signout, User } from "@/app/slices/auth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
	Building,
	Calendar,
	ChevronsUpDown,
	IdCard,
	LogOut,
	Mail,
	Phone,
	Shield,
} from "lucide-react";
import { useDispatch } from "react-redux";

const formatRole = (role: string) => {
	return role
		.replace(/_/g, " ")
		.toLowerCase()
		.replace(/\b\w/g, (l) => l.toUpperCase());
};

const formatDate = (dateString: string) => {
	return new Date(dateString).toLocaleDateString("en-US", {
		year: "numeric",
		month: "short",
		day: "numeric",
	});
};

export function NavUser({ user }: { user: User | null }) {
	const dispatch = useDispatch();

	if (!user) return null;

	const getStatusColor = (status: string) => {
		return status.toLowerCase() === "active" ? "bg-green-500" : "bg-red-500";
	};

	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button
					variant="ghost"
					className="h-9 px-3 flex items-center gap-2 hover:bg-accent hover:text-accent-foreground"
				>
					<Avatar className="h-7 w-7 rounded-lg">
						<AvatarImage src={user.images} alt={`${user.firstName} ${user.lastName}`} />
						<AvatarFallback className="rounded-lg text-xs font-medium">
							{user.firstName.charAt(0).toUpperCase()}
							{user.lastName.charAt(0).toUpperCase()}
						</AvatarFallback>
					</Avatar>
					<div className="flex flex-col items-start">
						<span className="text-sm font-medium">{user.firstName}</span>
						<div className="flex items-center gap-1">
							<div
								className={`w-2 h-2 rounded-full ${getStatusColor(user.status)}`}
								title={user.status}
							/>
							<span className="text-xs text-muted-foreground">
								{user.status.toLowerCase()}
							</span>
						</div>
					</div>
					<ChevronsUpDown className="ml-auto size-4" />
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent
				className="w-72 rounded-lg"
				side="bottom"
				align="end"
				sideOffset={8}
			>
				<DropdownMenuLabel className="p-0 font-normal">
					<div className="flex items-start gap-3 px-3 py-3">
						<Avatar className="h-12 w-12 rounded-lg">
							<AvatarImage
								src={user.images}
								alt={`${user.firstName} ${user.lastName}`}
							/>
							<AvatarFallback className="rounded-lg text-lg">
								{user.firstName.charAt(0).toUpperCase()}
								{user.lastName.charAt(0).toUpperCase()}
							</AvatarFallback>
						</Avatar>
						<div className="flex-1 space-y-1">
							<div className="flex items-center gap-2">
								<span className="font-semibold text-base">
									{user.firstName} {user.lastName}
								</span>
								<Badge
									variant={
										user.status.toLowerCase() === "active"
											? "default"
											: "destructive"
									}
									className="text-xs px-2 py-0"
								>
									{user.status.toUpperCase()}
								</Badge>
							</div>
							<div className="flex items-center gap-1 text-sm text-muted-foreground">
								<Shield className="h-3 w-3" />
								<span>{formatRole(user.role)}</span>
							</div>
						</div>
					</div>
				</DropdownMenuLabel>

				<DropdownMenuSeparator />

				{/* Contact Information */}
				<div className="px-3 py-2 space-y-2">
					<div className="flex items-center gap-2 text-sm">
						<Phone className="h-4 w-4 text-muted-foreground" />
						<span>{user.msisdn}</span>
					</div>

					{user.emailAddress && (
						<div className="flex items-center gap-2 text-sm">
							<Mail className="h-4 w-4 text-muted-foreground" />
							<span className="truncate">{user.emailAddress}</span>
						</div>
					)}

					{user.idNumber && (
						<div className="flex items-center gap-2 text-sm">
							<IdCard className="h-4 w-4 text-muted-foreground" />
							<span>ID: {user.idNumber}</span>
						</div>
					)}

					{user.distributorId && (
						<div className="flex items-center gap-2 text-sm">
							<Building className="h-4 w-4 text-muted-foreground" />
							<span>Distributor: {user.distributorId}</span>
						</div>
					)}
				</div>

				{/* Account Dates */}
				{(user.createdAt || user.updatedAt) && (
					<>
						<DropdownMenuSeparator />
						<div className="px-3 py-2 space-y-1">
							{user.createdAt && (
								<div className="flex items-center gap-2 text-xs text-muted-foreground">
									<Calendar className="h-3 w-3" />
									<span>Created: {formatDate(user.createdAt)}</span>
								</div>
							)}

							{user.updatedAt && user.updatedAt !== user.createdAt && (
								<div className="flex items-center gap-2 text-xs text-muted-foreground">
									<Calendar className="h-3 w-3" />
									<span>Updated: {formatDate(user.updatedAt)}</span>
								</div>
							)}
						</div>
					</>
				)}

				<DropdownMenuSeparator />

				<DropdownMenuItem
					onClick={() => dispatch(signout())}
					className="text-red-600 focus:text-red-600"
				>
					<LogOut className="mr-2 h-4 w-4" />
					Log out
				</DropdownMenuItem>
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
