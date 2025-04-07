import { format } from "date-fns";

export const date = (date: string) => {
	return new Date(date).toDateString() + " " + new Date(date).toLocaleTimeString();
};

export const format_date = (date: string | Date | null) => {
	const def = "Date not set";
	if (!date) return def;

	const parsedDate = new Date(date);

	if (isNaN(parsedDate.getTime())) return def;

	return format(parsedDate, "dd MMM yyyy");
};
