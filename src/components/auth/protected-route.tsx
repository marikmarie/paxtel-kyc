import { RootState } from "@/app/store";
import { useSelector } from "react-redux";
import { Navigate, useLocation } from "react-router-dom";

interface ProtectedRouteProps {
	children: React.ReactNode;
	requiredPermissions?: {
		action: string;
		subject: string;
	}[];
}

export function ProtectedRoute({ children, requiredPermissions = [] }: ProtectedRouteProps) {
	const accessToken = useSelector((state: RootState) => state.auth.accessToken);
	const location = useLocation();

	if (!accessToken) {
		return <Navigate to="/signin" state={{ from: location }} replace />;
	}

	const hasPermission =
		requiredPermissions.length === 0 ||
		requiredPermissions.every(() => {
			return true;
		});

	if (!hasPermission) {
		return <Navigate to="/unauthorized" replace />;
	}

	return <>{children}</>;
}
