const LOCAL_PART_PATTERN = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+$/;
const DOMAIN_LABEL_PATTERN = /^[a-zA-Z0-9-]+$/;
const TLD_PATTERN = /^[a-zA-Z]{2,24}$/;

/** Validates an email address with strict local-part, domain-label, and TLD rules. */
export function isValidEmail(raw: string): boolean {
  const email = raw.trim();
  if (!email || email.length > 120 || /\s/.test(email)) {
    return false;
  }

  const atIndex = email.indexOf("@");
  if (atIndex <= 0 || atIndex !== email.lastIndexOf("@")) {
    return false;
  }

  const local = email.slice(0, atIndex);
  const domain = email.slice(atIndex + 1);

  if (
    local.length > 64 ||
    local.startsWith(".") ||
    local.endsWith(".") ||
    local.includes("..") ||
    !LOCAL_PART_PATTERN.test(local)
  ) {
    return false;
  }

  if (
    domain.length < 3 ||
    domain.length > 253 ||
    domain.startsWith(".") ||
    domain.endsWith(".") ||
    domain.includes("..")
  ) {
    return false;
  }

  const labels = domain.split(".");
  if (labels.length < 2) {
    return false;
  }

  for (const label of labels) {
    if (
      !label ||
      label.length > 63 ||
      label.startsWith("-") ||
      label.endsWith("-") ||
      !DOMAIN_LABEL_PATTERN.test(label)
    ) {
      return false;
    }
  }

  const tld = labels[labels.length - 1];
  return TLD_PATTERN.test(tld);
}
