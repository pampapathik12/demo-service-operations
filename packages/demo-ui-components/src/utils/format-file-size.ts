export function formatFileSize(
  bytes: number,
  decimals = 2,
): string {
  if (!Number.isFinite(bytes) || bytes < 0) {
    return "0 Bytes";
  }

  if (bytes === 0) {
    return "0 Bytes";
  }

  const units = ["Bytes", "KB", "MB", "GB", "TB"];
  const unitIndex = Math.min(
    Math.floor(Math.log(bytes) / Math.log(1024)),
    units.length - 1,
  );

  const value = bytes / Math.pow(1024, unitIndex);
  const precision = Math.max(0, Math.min(decimals, 6));

  return `${Number(value.toFixed(precision))} ${units[unitIndex]}`;
}
