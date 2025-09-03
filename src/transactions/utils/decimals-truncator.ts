export function truncateToTwoDecimals(value: any): string | null {
  if (typeof value !== 'string') {
    return value;
  }
  
  const match = value.match(/^\d+(\.\d+)?$/);
  if (!match) {
    return value;
  }

  const parts = value.split('.');
  
  if (parts.length === 1 || parts[1].length <= 2) {
    return value;
  }
  
  return `${parts[0]}.${parts[1].slice(0, 2)}`;
}