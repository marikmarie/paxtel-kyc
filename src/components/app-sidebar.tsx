import { RootState } from "@/app/store";
import { NavUser } from "@/components/nav-user";
import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarGroup,
	SidebarGroupLabel,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
	SidebarRail,
	useSidebar,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
import {
	Building,
	IdCard,
	KanbanSquare,
	List,
	Network,
	PanelLeft,
	PlusCircle,
	Shield,
	Ticket,
	Users,
} from "lucide-react";
import * as React from "react";
import { useSelector } from "react-redux";
import { NavLink, useLocation } from "react-router-dom";
import { Button } from "./ui/button";

export function MobileSidebarToggle() {
	const { setOpenMobile } = useSidebar();

	return (
		<Button
			size="icon"
			className="fixed left-4 top-4 z-50 md:hidden"
			onClick={() => setOpenMobile(true)}
		>
			<PanelLeft className="h-5 w-5" />
			<span className="sr-only">Open Sidebar</span>
		</Button>
	);
}

export function AppSidebar({ className }: React.ComponentProps<typeof Sidebar>) {
	const user = useSelector((state: RootState) => state.auth.user);
	const location = useLocation();

	const navItems = [
		{
			label: "Agents",
			icon: Ticket,
			href: "/agents",
			subItems: [
				{ label: "All Agents", href: "/agents/list", icon: List },
				{ label: "Agent View", href: "/agents/view", icon: KanbanSquare },
			],
		},
		{
			label: "Admins",
			icon: Shield,
			href: "/admins",
			subItems: [
				{ label: "All Admins", href: "/admins/list", icon: List },
				{ label: "New Admin", href: "/admins/new", icon: PlusCircle },
			],
		},
		{
			label: "Subscribers",
			icon: Users,
			href: "/subscribers",
			subItems: [
				{ label: "All Subscribers", href: "/subscribers/list", icon: List },
				{ label: "Subscriber View", href: "/subscribers/view", icon: KanbanSquare },
			],
		},
		{
			label: "Companies",
			icon: Building,
			href: "/companies",
			subItems: [
				{ label: "All Companies", href: "/companies/list", icon: List },
				{ label: "Company View", href: "/companies/view", icon: KanbanSquare },
			],
		},
		{
			label: "Distributors",
			icon: Network,
			href: "/distributors",
			subItems: [
				{ label: "All Distributors", href: "/distributors/list", icon: List },
				{ label: "New Distributor", href: "/distributors/new", icon: KanbanSquare },
			],
		},
		{
			label: "Sims",
			icon: IdCard,
			href: "/sims",
			subItems: [
				{ label: "All Sims", href: "/sims/list", icon: List },
				{ label: "Sim View", href: "/sims/view", icon: KanbanSquare },
			],
		},
	];

	const isActive = (href: string) => {
		return location.pathname === href || location.pathname.startsWith(`${href}/`);
	};

	return (
		<Sidebar collapsible="icon" className={cn("border-r text-white", className)}>
			<SidebarContent>
				<SidebarGroup>
					<SidebarGroupLabel className="my-4">
						<img src="/logo.png" alt="Paxtel Telecom" className="w-22 h-12" />
					</SidebarGroupLabel>
					<SidebarMenu>
						{navItems.map((item) => (
							<SidebarMenuItem key={item.href}>
								<SidebarMenuButton
									asChild
									tooltip={item.label}
									isActive={isActive(item.href)}
									className={cn(
										"transition-colors",
										isActive(item.href)
											? "bg-white/20 text-white font-bold"
											: "hover:bg-white/10 hover:text-white"
									)}
								>
									<NavLink to={item.href} className="flex items-center gap-2">
										<item.icon
											className={cn(
												"h-4 w-4",
												isActive(item.href) && "text-white"
											)}
										/>
										<span className={cn(isActive(item.href) && "text-white")}>
											{item.label}
										</span>
									</NavLink>
								</SidebarMenuButton>
							</SidebarMenuItem>
						))}
					</SidebarMenu>
				</SidebarGroup>
			</SidebarContent>

			<SidebarFooter>
				<NavUser user={user ?? null} />
			</SidebarFooter>
			<SidebarRail />
		</Sidebar>
	);
}
