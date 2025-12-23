import crypto from "crypto";

// In-memory store (replace with DB later)
const STORE = new Map();

function makeRegisterNo(dateStr) {
  // dateStr = YYYY-MM-DD
  const ymd = dateStr.replaceAll("-", "").slice(2); // YYMMDD
  // count existing for that day:
  const sameDay = [...STORE.values()].filter((x) => (x.date || "") === dateStr).length;
  const seq = String(sameDay + 1).padStart(2, "0");
  return `${ymd}-${seq}`;
}

export function listRegisters() {
  // newest first
  return [...STORE.values()].sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
}

export function getRegister(id) {
  return STORE.get(id);
}

export function createRegister(payload) {
  const id = crypto.randomUUID();
  const now = new Date().toISOString();

  const registerNo = payload.registerNo || makeRegisterNo(payload.date);

  const doc = {
    id,
    ...payload,
    registerNo,
    createdAt: now,
    updatedAt: now,
  };

  STORE.set(id, doc);
  return doc;
}

export function deleteRegister(id) {
  return STORE.delete(id);
}

export function clearRegisters() {
  STORE.clear();
}
