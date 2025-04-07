import { createBrowserRouter } from "react-router-dom";
import { AppLayout } from "@/components/layout/AppLayout";
import { ProtectedRoute } from "@/components/auth/protected-route";
import Signin from "@/pages/auth/signin";
import Dashboard from "@/pages/dashboard";
import SubscribersList from "@/pages/subscribers/subscribers.list";
import SubscriberDetails from "@/pages/subscribers/subscribers.details";
import CompaniesList from "@/pages/companies/companies.list";
import CompanyDetails from "@/pages/companies/companies.details";
import AddCompanyForm from "@/pages/companies/company.new";
import DistributorsList from "@/pages/distributors/distributors.list";
import DistributorDetails from "@/pages/distributors/distributor.details";
import AddDistributorForm from "@/pages/distributors/distributor.new";
import AgentsList from "@/pages/agents/agents.list";
import AgentDetails from "@/pages/agents/agents.details";
import AddAgentForm from "@/pages/agents/agents.new";
import AdminsList from "@/pages/admins/admins.list";
import AdminDetails from "@/pages/admins/admin.details";
import AddAdminForm from "@/pages/admins/admin.new";
import SimsList from "@/pages/sims/sims.list";
import RepresentativeForm from "@/pages/companies/representative.form";
import EditCompanyForm from "@/pages/companies/company.edit";
import Signup from "@/pages/auth/Signup";
import Otp from "@/pages/auth/otp";
import CreatePassword from "@/pages/auth/createpassword";
import DownloadPage from "@/pages/download/download";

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
