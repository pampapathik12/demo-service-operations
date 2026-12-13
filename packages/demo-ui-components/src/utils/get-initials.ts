export function getInitials(
  name: string,
  maxLength = 2,
): string {
  const normalizedName = name.trim();

  if (!normalizedName) {
    return "";
  }

  const words = normalizedName.split(/\s+/);
  const initials = words
    .slice(0, Math.max(1, maxLength))
    .map((word) => word.charAt(0).toUpperCase());

  return initials.join("");
}
