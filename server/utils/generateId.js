import crypto from 'crypto';

/**
 * Generates unique formatted IDs for lots, offers, transactions, and receipts
 */
export function generateLotId() {
  const randomDigits = Math.floor(100000 + Math.random() * 900000);
  return `EWL-2026-${randomDigits}`;
}

export function generateOfferId() {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `OFF-2026-${randomDigits}`;
}

export function generateTransactionId() {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `TXN-2026-${randomDigits}`;
}

export function generateReceiptId() {
  const randomDigits = Math.floor(100000 + Math.random() * 900000);
  return `RCP-2026-${randomDigits}`;
}

export function generateEventId() {
  return `EVT-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`;
}

/**
 * Checks if a string conforms to the standard UUID format.
 * Prevents PostgreSQL 22P02 "invalid input syntax for type uuid" error when querying.
 */
export function isUUID(str) {
  return typeof str === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(str.trim());
}
