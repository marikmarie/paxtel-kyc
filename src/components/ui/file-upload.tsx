import { ChangeEvent, forwardRef } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Upload } from "lucide-react";

export interface FileUploadProps {
	onBlur?: () => void;
	name?: string;
	label?: string;
	required?: boolean;
	maxSize?: number;
	accept?: string;
	className?: string;
	disabled?: boolean;
	value?: File | null;
	onChange?: (file: File | null) => void;
}

export const FileUpload = forwardRef<HTMLInputElement, FileUploadProps>(
	(
		{
			onBlur,
			name,
			label,
			required,
			maxSize = 5 * 1024 * 1024, // 5MB
			accept = ".pdf,.doc,.docx,.jpg,.jpeg,.png",
			className,
			disabled,
			value,
			onChange,
		},
		ref
	) => {
		const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
			const file = e.target.files?.[0] || null;
			if (file) {
				if (file.size > maxSize) {
					alert(`File size must be less than ${maxSize / 1024 / 1024}MB`);
					return;
				}
			}
			onChange?.(file);
		};

		return (
			<div className={cn("space-y-2", className)}>
				{label && (
					<label className="text-sm font-medium">
						{label}
						{required && <span className="text-red-500 ml-1">*</span>}
					</label>
				)}
				<div className="flex items-center gap-2">
					<Input
						type="file"
						ref={ref}
						name={name}
						onChange={handleFileChange}
						onBlur={onBlur}
						accept={accept}
						className="hidden"
						disabled={disabled}
					/>
					<Button
						type="button"
						variant="outline"
						onClick={() => {
							const input = document.querySelector(
								`input[name="${name}"]`
							) as HTMLInputElement;
							input?.click();
						}}
						disabled={disabled}
					>
						<Upload className="h-4 w-4 mr-2" />
						Upload File
					</Button>
					{value && <span className="text-sm text-gray-500 truncate">{value.name}</span>}
				</div>
			</div>
		);
	}
);
