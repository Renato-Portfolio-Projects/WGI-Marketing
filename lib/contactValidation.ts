// Disposable/throwaway email providers to block.
// Everything else is allowed — this list exists to raise the effort bar for spam,
// not to restrict legitimate senders. Add domains here as you encounter abuse.
const BLOCKED_EMAIL_DOMAINS = [
  "mailinator.com",
  "guerrillamail.com",
  "guerrillamail.net",
  "guerrillamail.org",
  "guerrillamail.biz",
  "guerrillamail.de",
  "guerrillamailblock.com",
  "tempmail.com",
  "temp-mail.org",
  "throwam.com",
  "sharklasers.com",
  "guerrillamailblock.com",
  "grr.la",
  "spam4.me",
  "trashmail.com",
  "trashmail.me",
  "trashmail.net",
  "trashmail.at",
  "trashmail.io",
  "dispostable.com",
  "yopmail.com",
  "yopmail.fr",
  "cool.fr.nf",
  "jetable.fr.nf",
  "nospam.ze.tc",
  "nomail.xl.cx",
  "mega.zik.dj",
  "speed.1s.fr",
  "courriel.fr.nf",
  "moncourrier.fr.nf",
  "monemail.fr.nf",
  "monmail.fr.nf",
  "fakeinbox.com",
  "maildrop.cc",
  "mailnull.com",
  "spamgourmet.com",
  "binkmail.com",
  "bob.email",
  "getonemail.com",
  "inboxbear.com",
  "lol.ovpn.to",
  "mvrht.com",
  "nowmail.host",
  "spammail.me",
  "trbvm.com",
  "wegwerfadresse.de",
  "10minutemail.com",
  "10minutemail.net",
  "10minutemail.org",
  "20minutemail.com",
  "throwam.com",
];

// Returns true if the email passes format check and is not from a known
// throwaway provider. Custom business domains (e.g. yourcompany.com) pass freely.
export function isEmailAllowed(email: string): boolean {
  const trimmed = email.trim().toLowerCase();
  const parts = trimmed.split("@");
  if (parts.length !== 2 || !parts[0] || !parts[1]) return false;
  const domain = parts[1];
  if (BLOCKED_EMAIL_DOMAINS.includes(domain)) return false;
  // Domain must have at least one dot and no consecutive dots
  if (!domain.includes(".") || domain.includes("..")) return false;
  return true;
}

const BLOCKED_NAME_PATTERNS = [
  /\bfuck\b/i,
  /\bshit\b/i,
  /\bass(hole)?\b/i,
  /\bbitch\b/i,
  /\bdick\b/i,
  /\bcunt\b/i,
  /\bpiss\b/i,
  /\bwhore\b/i,
];

export function containsProfanity(text: string): boolean {
  return BLOCKED_NAME_PATTERNS.some((pattern) => pattern.test(text));
}

export type InquiryType =
  | "advertising"
  | "support"
  | "meta-recovery";

export const INQUIRY_OPTIONS: { value: InquiryType; label: string }[] = [
  { value: "advertising", label: "Advertising & Consultation" },
  { value: "support", label: "Support Inquiries" },
  { value: "meta-recovery", label: "Meta Support Tickets & Account Retrieval" },
];

// Each inquiry type routes to a separate Formspree form / business inbox.
// advertising  → Advertising & Consultation inbox
// support      → Support Inquiries inbox
// meta-recovery → Meta Support Tickets & Account Retrieval inbox
export const FORMSPREE_ENDPOINTS: Record<InquiryType, string> = {
  advertising: "https://formspree.io/f/mwvykznb",
  support: "https://formspree.io/f/xzdobwqq",
  "meta-recovery": "https://formspree.io/f/xeenqdwb",
};
