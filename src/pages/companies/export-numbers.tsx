import { Button } from "@/components/ui/button";
import { useCompanies } from "@/hooks/useCompanies";
import { Download } from "lucide-react";

interface ExportNumbersProps {
	companyId: number;
	totalNumbers: number;
}

export default function ExportNumbers({ companyId, totalNumbers }: ExportNumbersProps) {
	const { exportCompanyNumbers, isExportingNumbers } = useCompanies(companyId);

	const handleExport = () => {
		exportCompanyNumbers({
			companyId,
			format: "csv",
		});
	};

	if (totalNumbers === 0) {
		return null;
	}

	return (
		<Button
			variant="outline"
			size="sm"
			onClick={() => handleExport()}
			disabled={isExportingNumbers}
		>
			<Download className="h-4 w-4 mr-2" />
			Export
		</Button>
	);
}
