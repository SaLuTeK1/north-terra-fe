import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';





export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs))
}

export function formatIsoToDDMMYYYY(iso: string) {
	const d = new Date(iso)
	const dd = String(d.getUTCDate()).padStart(2, '0')
	const mm = String(d.getUTCMonth() + 1).padStart(2, '0')
	const yyyy = d.getUTCFullYear()
	return `${dd}/${mm}/${yyyy}`
}
