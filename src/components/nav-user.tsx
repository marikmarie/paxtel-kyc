"use client";

import { signout, User } from "@/app/slices/auth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronsUpDown, LogOut } from "lucide-react";
import { useDispatch } from "react-redux";

export function NavUser({ user }: { user: User | null }) {
	const dispatch = useDispatch();

	if (!user) return null;

	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button
					variant="ghost"
					className="h-9 px-3 flex items-center gap-2 hover:bg-accent hover:text-accent-foreground"
				>
					<Avatar className="h-7 w-7 rounded-lg">
						<AvatarImage src={user.firstName} alt={user.firstName} />
						<AvatarFallback className="rounded-lg text-xs font-medium">
							{user.firstName.charAt(0).toUpperCase()}
						</AvatarFallback>
					</Avatar>
					<ChevronsUpDown className="ml-auto size-4" />
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent
				className="w-56 rounded-lg"
				side="bottom"
				align="end"
				sideOffset={8}
			>
				<DropdownMenuLabel className="p-0 font-normal">
					<div className="flex items-center gap-2 px-2 py-1.5 text-left text-sm">
						<Avatar className="h-8 w-8 rounded-lg">
							<AvatarImage src={user.firstName} alt={user.msisdn} />
							<AvatarFallback className="rounded-lg">
								{user.firstName.charAt(0).toUpperCase()}
							</AvatarFallback>
						</Avatar>
						<div className="grid flex-1 text-left text-sm leading-tight">
							<span className="truncate font-semibold">
								{user.firstName} {user.lastName}
							</span>
							<span className="truncate text-xs text-muted-foreground">
								{user.msisdn}
							</span>
						</div>
					</div>
				</DropdownMenuLabel>
				<DropdownMenuSeparator />
				<DropdownMenuItem onClick={() => dispatch(signout())}>
					<LogOut className="mr-2 h-4 w-4" />
					Log out
				</DropdownMenuItem>
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
