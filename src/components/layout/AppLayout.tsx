import { Outlet } from "react-router-dom";

import { AppHeader } from "@/components/layout/AppHeader";

export function AppLayout() {
	return (
		<div className="min-h-screen bg-background">
			<AppHeader />
			<main className="container-fluid max-w-screen-2xl mx-auto p-2">
				<Outlet />
			</main>
		</div>
	);
}
