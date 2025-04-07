import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Loader2, Download, Smartphone, Shield, CheckCircle } from "lucide-react";
import { toast } from "sonner";
import useRequest from "@/hooks/useRequest";

export default function DownloadPage() {
	const request = useRequest();

	const { mutate: downloadApp, isPending } = useMutation({
		mutationFn: () =>
			request.get("/downloadmobileapp", {
				responseType: "blob",
				headers: {
					"Content-Type": "application/octet-stream",
					Accept: "application/octet-stream",
				},
			}),
		onSuccess: (response) => {
			const blob = new Blob([response.data], {
				type: "application/vnd.android.package-archive",
			});
			const anchorTag = document.createElement("a");
			anchorTag.href = URL.createObjectURL(blob);
			anchorTag.download = "paxtel-kyc-app.apk";
			anchorTag.style.display = "none";

			document.body.appendChild(anchorTag);
			anchorTag.click();

			setTimeout(() => {
				URL.revokeObjectURL(anchorTag.href);
				document.body.removeChild(anchorTag);
			}, 100);
		},
		onError: (error: any) => {
			toast.error(error?.response?.data?.message || "Failed to download app");
		},
	});

	return (
		<div className="min-h-screen bg-gradient-to-b from-background to-muted/20 flex items-center justify-center">
			<div className="container max-w-4xl mx-auto px-4 py-12">
				<div className="grid md:grid-cols-2 gap-4 items-center">
					<div className="space-y-8 text-center md:text-left">
						<div className="space-y-4">
							<h1 className="text-4xl md:text-5xl font-bold tracking-tight">
								PaxTel KYC Mobile App
							</h1>
							<p className="text-lg text-muted-foreground">
								Streamline your KYC process with our powerful mobile application
								designed specifically for agents.
							</p>
						</div>

						<div className="space-y-6">
							<div className="flex items-center gap-4">
								<Smartphone className="h-6 w-6 text-primary" />
								<div>
									<h3 className="font-semibold">Mobile-First Design</h3>
									<p className="text-sm text-muted-foreground">
										Optimized for all mobile devices
									</p>
								</div>
							</div>
							<div className="flex items-center gap-4">
								<Shield className="h-6 w-6 text-primary" />
								<div>
									<h3 className="font-semibold">Secure & Reliable</h3>
									<p className="text-sm text-muted-foreground">
										Bank-grade security for all transactions
									</p>
								</div>
							</div>
							<div className="flex items-center gap-4">
								<CheckCircle className="h-6 w-6 text-primary" />
								<div>
									<h3 className="font-semibold">Easy to Use</h3>
									<p className="text-sm text-muted-foreground">
										Intuitive interface for quick KYC processing
									</p>
								</div>
							</div>
						</div>

						<Button
							size="lg"
							onClick={() => downloadApp()}
							disabled={isPending}
							className="w-full md:w-auto mx-auto md:mx-0"
						>
							{isPending ? (
								<>
									<Loader2 className="mr-2 h-4 w-4 animate-spin" />
									Downloading...
								</>
							) : (
								<>
									<Download className="mr-2 h-4 w-4" />
									Download App
								</>
							)}
						</Button>
					</div>

					<div className="relative flex justify-center md:justify-end">
						<img src="/app-banner.png" alt="PaxTel KYC App" width={250} />
						<div className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-3xl" />
						<div className="absolute -top-4 -left-4 w-24 h-24 bg-primary/10 rounded-full blur-3xl" />
					</div>
				</div>
			</div>
		</div>
	);
}
