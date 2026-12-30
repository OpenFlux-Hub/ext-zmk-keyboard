/**
 * Self-contained collision-resistant deviceKey helper (OpenFlux SDK v1).
 * Prevents USB SerialNumber placeholder collisions (e.g. "0123456789").
 */

export const PLACEHOLDER_SN_SET = new Set([
  '',
  '0123456789',
  '00000000',
  '12345678',
  '123123123',
  '9999',
  'unknown',
]);

/**
 * Determine whether a USB SerialNumber string is a known placeholder / invalid value.
 * @param {string | number | null | undefined} sn
 * @returns {boolean}
 */
export function isPlaceholderSerialNumber(sn) {
  if (sn === null || sn === undefined) return true;
  const normalized = String(sn).trim().toLowerCase();
  if (!normalized) return true;
  return PLACEHOLDER_SN_SET.has(normalized);
}

function formatHex4(value) {
  if (typeof value === 'number' && Number.isFinite(value) && value >= 0) {
    return Math.trunc(value).toString(16).padStart(4, '0').toLowerCase();
  }
  if (typeof value === 'string' && value.trim()) {
    const cleaned = value.trim().replace(/^0x/i, '');
    const parsed = Number.parseInt(cleaned, 16);
    if (Number.isFinite(parsed) && parsed >= 0) {
      return parsed.toString(16).padStart(4, '0').toLowerCase();
    }
  }
  return '0000';
}

function normalizeProductName(productName) {
  if (typeof productName !== 'string') return 'Unknown Device';
  const cleaned = productName
    .replace(/[\u0000-\u001F\u007F]/g, '')
    .replace(/:/g, '-')
    .replace(/\s+/g, ' ')
    .trim();
  return cleaned || 'Unknown Device';
}

/**
 * Build a collision-resistant stable deviceKey independent of USB SerialNumber.
 * Format: `<extId>:<category>:<protocolFamily>:<vidHex>:<pidHex>:<normalizedProductName>`
 */
export function buildStableDeviceKey({
  extensionId = 'unknown',
  category = 'other',
  protocolFamily = 'default',
  vendorId = 0,
  productId = 0,
  productName = 'Unknown Device',
} = {}) {
  const ext = String(extensionId || 'unknown').trim() || 'unknown';
  const cat = String(category || 'other').trim() || 'other';
  const proto = String(protocolFamily || 'default').trim() || 'default';
  const vidHex = formatHex4(vendorId);
  const pidHex = formatHex4(productId);
  const name = normalizeProductName(productName);
  return `${ext}:${cat}:${proto}:${vidHex}:${pidHex}:${name}`;
}
