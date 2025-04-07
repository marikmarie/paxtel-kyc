import { useState } from "react";
import { Document, Page } from "react-pdf";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
// import * as pdfjsLib from "pdfjs-dist";

// pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
// 	"pdfjs-dist/build/pdf.worker.min.mjs",
// 	import.meta.url
// ).toString();

interface PDFViewerProps {
	pdfUrl: string;
	title?: string;
}

export function PDFViewer({ pdfUrl, title }: PDFViewerProps) {
	const [numPages, setNumPages] = useState<number>();
	const [pageNumber, setPageNumber] = useState<number>(1);

	function onDocumentLoadSuccess({ numPages }: { numPages: number }): void {
		setNumPages(numPages);
	}

	const goToPrevPage = () => {
		if (pageNumber > 1) {
			setPageNumber(pageNumber - 1);
		}
	};

	const goToNextPage = () => {
		if (numPages && pageNumber < numPages) {
			setPageNumber(pageNumber + 1);
		}
	};

	return (
		<div className="flex flex-col h-full">
			{title && <h2 className="text-lg font-semibold mb-4">{title}</h2>}
			<div className="flex-1 overflow-auto">
				<Document file={pdfUrl} onLoadSuccess={onDocumentLoadSuccess}>
					<Page pageNumber={pageNumber} />
				</Document>
			</div>
			<div className="flex items-center justify-between mt-4">
				<div className="flex items-center gap-2">
					<Button
						variant="outline"
						size="icon"
						onClick={goToPrevPage}
						disabled={pageNumber <= 1}
					>
						<ChevronLeft className="h-4 w-4" />
					</Button>
					<span className="text-sm">
						Page {pageNumber} of {numPages}
					</span>
					<Button
						variant="outline"
						size="icon"
						onClick={goToNextPage}
						disabled={!numPages || pageNumber >= numPages}
					>
						<ChevronRight className="h-4 w-4" />
					</Button>
				</div>
			</div>
		</div>
	);
}
