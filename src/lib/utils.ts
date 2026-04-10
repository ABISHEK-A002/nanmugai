import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getWhatsAppEnrollmentLink(serviceName: string): string {
  const phoneNumber = "919342093851"; // India country code + number
  const message = `Hello! I'm interested in enrolling in the "${serviceName}" class. Could you please provide more details?`;
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
}
