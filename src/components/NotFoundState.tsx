import { Button } from "@/components/ui/button";

type NotFoundStateProps = {
	onBack: () => void;
	notFoundMessage: string;
	backMessage: string;
};

export function NotFoundState({ onBack, backMessage, notFoundMessage }: NotFoundStateProps) {
	return (
		<div className="flex h-[50vh] flex-col items-center justify-center gap-4">
			<h2 className="text-2xl font-bold">{notFoundMessage}</h2>
			<Button onClick={onBack}>{backMessage}</Button>
		</div>
	);
}
