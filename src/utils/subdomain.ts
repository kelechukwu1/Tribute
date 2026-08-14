// ─── Subdomain Utilities ──────────────────────────────────────────────────────

const TAKEN_SUBDOMAINS = [
  "john-doe", "jane-smith", "mary-johnson", "robert-brown",
  "demo", "test", "example", "sample",
];

/**
 * Sanitizes a raw string into a valid subdomain slug.
 * e.g. "John Doe" -> "john-doe"
 */
export function sanitizeSubdomain(raw: string): string {
  return raw
    .toLowerCase()
    .trimStart() // only trim start so trailing spaces can trigger hyphen replacement if needed, though \s+ handles spaces anyway
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-/, ""); // Only strip leading hyphens so users can type trailing hyphens
}

/**
 * Auto-generates a subdomain suggestion from a full name.
 * e.g. ("John", "William", "Doe") -> "john-doe"
 */
export function suggestSubdomain(
  firstName: string,
  middleName?: string,
  lastName?: string
): string {
  const parts = [firstName, lastName].filter(Boolean);
  return sanitizeSubdomain(parts.join(" "));
}

type SubdomainStatus = "available" | "taken" | "checking" | "idle";

export interface SubdomainCheckResult {
  status: SubdomainStatus;
  message?: string;
}

/**
 * Mock async subdomain availability check.
 * Simulates a 600ms API call.
 */
export async function checkSubdomainAvailability(
  subdomain: string
): Promise<SubdomainCheckResult> {
  await new Promise((resolve) => setTimeout(resolve, 600));

  if (TAKEN_SUBDOMAINS.includes(subdomain)) {
    return { status: "taken", message: "This subdomain is already taken." };
  }

  return { status: "available", message: "This subdomain is available!" };
}
