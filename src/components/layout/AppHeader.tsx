import { RootState } from "@/app/store";
import { NavUser } from "@/components/nav-user";
import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import {
	Building,
	ChevronDown,
	IdCard,
	List,
	Menu,
	Network,
	PlusCircle,
	Shield,
	Ticket,
	Users,
} from "lucide-react";
import * as React from "react";
import { useSelector } from "react-redux";
import { NavLink, useLocation } from "react-router-dom";

const HEADER_HEIGHT = "4rem";

export function AppHeader() {
	const user = useSelector((state: RootState) => state.auth.user);
	const location = useLocation();
	const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
	const [openDropdowns, setOpenDropdowns] = React.useState<Set<string>>(new Set());

	const navItems = [
		{
			label: "Agents",
			icon: Ticket,
			href: "/agents",
			subItems: [
				{ label: "All Agents", href: "/agents", icon: List },
				{ label: "Create Agent", href: "/agents/new", icon: PlusCircle },
			],
		},
		{
			label: "Admins",
			icon: Shield,
			href: "/admins",
			subItems: [
				{ label: "All Admins", href: "/admins", icon: List },
				{ label: "Create Admin", href: "/admins/new", icon: PlusCircle },
			],
		},
		{
			label: "Subscribers",
			icon: Users,
			href: "/subscribers",
			subItems: [{ label: "All Subscribers", href: "/subscribers", icon: List }],
		},
		{
			label: "Companies",
			icon: Building,
			href: "/companies",
			subItems: [
				{ label: "All Companies", href: "/companies", icon: List },
				{ label: "Create Company", href: "/companies/new", icon: PlusCircle },
			],
		},
		{
			label: "Distributors",
			icon: Network,
			href: "/distributors",
			subItems: [
				{ label: "All Distributors", href: "/distributors", icon: List },
				{ label: "Create Distributor", href: "/distributors/new", icon: PlusCircle },
			],
		},
		{
			label: "Sims",
			icon: IdCard,
			href: "/sims",
			subItems: [{ label: "All Sims", href: "/sims", icon: List }],
		},
	];

	const isActive = (href: string) => {
		return location.pathname === href || location.pathname.startsWith(`${href}/`);
	};

	const isParentActive = (subItems: (typeof navItems)[0]["subItems"]) => {
		return subItems.some((item) => isActive(item.href));
	};

	const handleDropdownOpenChange = (href: string, open: boolean) => {
		setOpenDropdowns((prev) => {
			const newSet = new Set(prev);
			if (open) {
				newSet.add(href);
			} else {
				newSet.delete(href);
			}
			return newSet;
		});
	};

	return (
		<header
			className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
			style={{ height: HEADER_HEIGHT }}
		>
			<div className="container-fluid max-w-screen-2xl mx-auto flex h-full items-center justify-between px-4">
				<NavLink
					to="/"
					className="flex items-center gap-3 transition-opacity hover:opacity-80"
				>
					<img src="/logo.png" alt="Paxtel Telecom" className="h-10 w-auto" />
				</NavLink>

				<nav className="hidden lg:flex items-center gap-1">
					{navItems.map((item) => {
						const isItemActive = isParentActive(item.subItems);
						const isOpen = openDropdowns.has(item.href);

						return (
							<DropdownMenu
								key={item.href}
								open={isOpen}
								onOpenChange={(open) => handleDropdownOpenChange(item.href, open)}
							>
								<DropdownMenuTrigger asChild>
									<Button
										variant="ghost"
										className={cn(
											"h-9 px-3 text-sm font-medium transition-all duration-200",
											isItemActive
												? "bg-primary text-primary-foreground shadow-sm"
												: "hover:bg-accent hover:text-accent-foreground"
										)}
									>
										<item.icon className="mr-2 h-4 w-4" />
										{item.label}
										<ChevronDown
											className={cn(
												"ml-1 h-3 w-3 transition-transform duration-200",
												isOpen && "rotate-180"
											)}
										/>
									</Button>
								</DropdownMenuTrigger>
								<DropdownMenuContent align="start" className="w-56" sideOffset={8}>
									{item.subItems.map((subItem) => (
										<DropdownMenuItem key={subItem.href} asChild>
											<NavLink
												to={subItem.href}
												className={cn(
													"flex items-center gap-2 cursor-pointer",
													isActive(subItem.href) &&
														"bg-accent text-accent-foreground font-medium"
												)}
											>
												<subItem.icon className="h-4 w-4" />
												{subItem.label}
											</NavLink>
										</DropdownMenuItem>
									))}
								</DropdownMenuContent>
							</DropdownMenu>
						);
					})}
				</nav>

				<div className="lg:hidden">
					<Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
						<SheetTrigger asChild>
							<Button variant="ghost" size="icon" className="h-9 w-9">
								<Menu className="h-5 w-5" />
								<span className="sr-only">Toggle menu</span>
							</Button>
						</SheetTrigger>
						<SheetContent side="left" className="w-[300px] p-0">
							<div className="flex flex-col h-full">
								<div className="flex items-center gap-3 p-4 border-b">
									<img
										src="/logo.png"
										alt="Paxtel Telecom"
										className="h-8 w-auto"
									/>
								</div>

								<div className="flex-1 overflow-y-auto p-4">
									<div className="space-y-4">
										{navItems.map((item) => (
											<div key={item.href} className="space-y-2">
												<div className="flex items-center gap-2 px-2 py-1 text-sm font-medium text-muted-foreground">
													<item.icon className="h-4 w-4" />
													{item.label}
												</div>
												<div className="ml-6 space-y-1">
													{item.subItems.map((subItem) => (
														<NavLink
															key={subItem.href}
															to={subItem.href}
															className={cn(
																"flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors hover:bg-accent hover:text-accent-foreground",
																isActive(subItem.href) &&
																	"bg-accent text-accent-foreground font-medium"
															)}
															onClick={() => setMobileMenuOpen(false)}
														>
															<subItem.icon className="h-4 w-4" />
															{subItem.label}
														</NavLink>
													))}
												</div>
											</div>
										))}
									</div>
								</div>
							</div>
						</SheetContent>
					</Sheet>
				</div>

				<div className="flex items-center gap-2">
					<NavUser user={user ?? null} />
				</div>
			</div>
		</header>
	);
}
