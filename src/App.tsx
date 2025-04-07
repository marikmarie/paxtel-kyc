import { RouterProvider } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { Toaster } from "sonner";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { ThemeProvider } from "@/components/theme-provider";
import { router } from "@/routes";

import store, { persistor } from "@/app/store";

const queryClient = new QueryClient({
	defaultOptions: {
		queries: {
			staleTime: 0,
			gcTime: 0,
			retry: (failureCount, error: any) => {
				if (error?.response?.status === 404) return false;
				if (error?.response?.status === 401) return false;
				return failureCount < 2;
			},
		},
		mutations: {
			retry: false,
			networkMode: "offlineFirst",
		},
	},
});

export default function App() {
	return (
		<QueryClientProvider client={queryClient}>
			<ThemeProvider defaultTheme="system">
				<Provider store={store}>
					<PersistGate loading={null} persistor={persistor}>
						<RouterProvider router={router} />
						<Toaster duration={5000} position="top-right" expand={true} richColors />
					</PersistGate>
				</Provider>
				<ReactQueryDevtools initialIsOpen={false} />
			</ThemeProvider>
		</QueryClientProvider>
	);
}
