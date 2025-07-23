import { format } from "date-fns";

export const date = (date: string) => {
	return new Date(date).toDateString() + " " + new Date(date).toLocaleTimeString();
};

export const format_date = (date: string | Date | null, time?: boolean) => {
	const def = "Date not set";
	if (!date) return def;

	const parsedDate = new Date(date);

	if (isNaN(parsedDate.getTime())) return def;

	return time ? format(parsedDate, "dd MMM yyyy hh:mm a") : format(parsedDate, "dd MMM yyyy");
};
