export function isNonEmpty(value: string, minLength = 1): boolean {
  return value.trim().length >= minLength;
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

/**
 * Validates 10-digit Indian mobile numbers with optional +91 / 0 prefix and spaces/hyphens.
 */
export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/[\s()-]/g, '');
  return /^(\+91|91|0)?[6-9]\d{9}$/.test(digits);
}

export function isValidCoordinatePair(lat: string, lng: string): boolean {
  const latNum = Number(lat);
  const lngNum = Number(lng);
  return (
    Number.isFinite(latNum) &&
    Number.isFinite(lngNum) &&
    latNum >= -90 &&
    latNum <= 90 &&
    lngNum >= -180 &&
    lngNum <= 180
  );
}
