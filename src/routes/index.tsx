import { ProtectedRoute } from "@/components/auth/protected-route";
import { AppLayout } from "@/components/layout/AppLayout";
import AdminDetails from "@/pages/admins/admin.details";
import AddAdminForm from "@/pages/admins/admin.new";
import AdminsList from "@/pages/admins/admins.list";
import AgentDetails from "@/pages/agents/agents.details";
import AgentsList from "@/pages/agents/agents.list";
import AddAgentForm from "@/pages/agents/agents.new";
import Signup from "@/pages/auth/Signup";
import CreatePassword from "@/pages/auth/createpassword";
import Otp from "@/pages/auth/otp";
import Signin from "@/pages/auth/signin";
import CompanyDetails from "@/pages/companies/companies.details";
import CompaniesList from "@/pages/companies/companies.list";
import EditCompanyForm from "@/pages/companies/company.edit";
import AddCompanyForm from "@/pages/companies/company.new";
import RepresentativeForm from "@/pages/companies/representative.form";
import Dashboard from "@/pages/dashboard";
import DistributorDetails from "@/pages/distributors/distributor.details";
import AddDistributorForm from "@/pages/distributors/distributor.new";
import DistributorsList from "@/pages/distributors/distributors.list";
import DownloadPage from "@/pages/download/download";
import HandlerDetailsPage from "@/pages/handlers/handler.details";
import SimsList from "@/pages/sims/sims.list";
import SubscriberDetails from "@/pages/subscribers/subscribers.details";
import SubscribersList from "@/pages/subscribers/subscribers.list";
import { createBrowserRouter } from "react-router-dom";

export const router = createBrowserRouter([
	{
		element: (
			<ProtectedRoute>
				<AppLayout />
			</ProtectedRoute>
		),
		children: [
			{
				path: "/",
				element: <Dashboard />,
			},
			{
				path: "subscribers",
				children: [
					{
						index: true,
						element: <SubscribersList />,
					},
					{
						path: ":id",
						element: <SubscriberDetails />,
					},
				],
			},
			{
				path: "agents",
				children: [
					{
						index: true,
						element: <AgentsList />,
					},
					{
						path: "new",
						element: <AddAgentForm />,
					},
					{
						path: ":id",
						element: <AgentDetails />,
					},
				],
			},
			{
				path: "admins",
				children: [
					{
						index: true,
						element: <AdminsList />,
					},
					{
						path: "new",
						element: <AddAdminForm />,
					},
					{
						path: ":id",
						element: <AdminDetails />,
					},
				],
			},
			{
				path: "companies",
				children: [
					{
						index: true,
						element: <CompaniesList />,
					},
					{
						path: "new",
						element: <AddCompanyForm />,
					},
					{
						path: ":id",
						element: <CompanyDetails />,
					},
					{
						path: ":id/edit",
						element: <EditCompanyForm />,
					},
					{
						path: ":id/representatives",
						element: <RepresentativeForm />,
					},
				],
			},
			{
				path: "distributors",
				children: [
					{
						index: true,
						element: <DistributorsList />,
					},
					{
						path: "new",
						element: <AddDistributorForm />,
					},
					{
						path: ":id",
						element: <DistributorDetails />,
					},
				],
			},
			{
				path: "sims",
				children: [
					{
						index: true,
						element: <SimsList />,
					},
				],
			},
			{
				path: "handlers",
				children: [
					{
						path: ":id",
						element: <HandlerDetailsPage />,
					},
				],
			},
		],
	},
	{
		path: "/",
		children: [
			{
				path: "signin",
				element: <Signin />,
			},
			{
				path: "signup",
				element: <Signup />,
			},
			{
				path: "otp",
				element: <Otp />,
			},
			{
				path: "password",
				element: <CreatePassword />,
			},
		],
	},
	{
		path: "/download",
		element: <DownloadPage />,
	},
]);
