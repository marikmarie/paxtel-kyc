"use client";

import { ChevronsUpDown, LogOut, Moon, Sun, Monitor } from "lucide-react";
import { Theme, useTheme } from "@/components/theme-provider";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
	DropdownMenuSub,
	DropdownMenuSubTrigger,
	DropdownMenuSubContent,
	DropdownMenuRadioGroup,
	DropdownMenuRadioItem,
} from "@/components/ui/dropdown-menu";
import {
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
	useSidebar,
} from "@/components/ui/sidebar";
import { signout, User } from "@/app/slices/auth";
import { useDispatch } from "react-redux";

export function NavUser({ user }: { user: User | null }) {
	const { isMobile } = useSidebar();
	const { theme, setTheme } = useTheme();
	const dispatch = useDispatch();

	if (!user) return null;

	return (
		<SidebarMenu>
			<SidebarMenuItem>
				<DropdownMenu>
					<DropdownMenuTrigger asChild>
						<SidebarMenuButton
							size="lg"
							className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
						>
							<Avatar className="h-8 w-8 rounded-lg">
								<AvatarImage src={user.firstName} alt={user.firstName} />
								<AvatarFallback className="rounded-lg">
									{user.firstName.charAt(0).toUpperCase()}
								</AvatarFallback>
							</Avatar>
							<div className="grid flex-1 text-left text-sm leading-tight">
								<span className="truncate font-semibold">
									{user.firstName} {user.lastName}
								</span>
								<span className="truncate text-xs">{user.msisdn}</span>
							</div>
							<ChevronsUpDown className="ml-auto size-4" />
						</SidebarMenuButton>
					</DropdownMenuTrigger>
					<DropdownMenuContent
						className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg"
						side={isMobile ? "bottom" : "right"}
						align="end"
						sideOffset={4}
					>
						<DropdownMenuLabel className="p-0 font-normal">
							<div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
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
									<span className="truncate text-xs">{user.msisdn}</span>
								</div>
							</div>
						</DropdownMenuLabel>
						<DropdownMenuSeparator />
						<DropdownMenuSub>
							<DropdownMenuSubTrigger>
								{theme === "light" && <Sun className="mr-2 h-4 w-4" />}
								{theme === "dark" && <Moon className="mr-2 h-4 w-4" />}
								{theme === "system" && <Monitor className="mr-2 h-4 w-4" />}
								Theme
							</DropdownMenuSubTrigger>
							<DropdownMenuSubContent>
								<DropdownMenuRadioGroup
									value={theme}
									onValueChange={(value) => setTheme(value as Theme)}
								>
									<DropdownMenuRadioItem value="light">
										<Sun className="mr-2 h-4 w-4" />
										Light
									</DropdownMenuRadioItem>
									<DropdownMenuRadioItem value="dark">
										<Moon className="mr-2 h-4 w-4" />
										Dark
									</DropdownMenuRadioItem>
									<DropdownMenuRadioItem value="system">
										<Monitor className="mr-2 h-4 w-4" />
										System
									</DropdownMenuRadioItem>
								</DropdownMenuRadioGroup>
							</DropdownMenuSubContent>
						</DropdownMenuSub>
						<DropdownMenuSeparator />
						<DropdownMenuItem onClick={() => dispatch(signout())}>
							<LogOut className="mr-2 h-4 w-4" />
							Log out
						</DropdownMenuItem>
					</DropdownMenuContent>
				</DropdownMenu>
			</SidebarMenuItem>
		</SidebarMenu>
	);
}
