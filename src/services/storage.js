import { seedRequests, seedSitters } from '../domain/seed';

const STORAGE_KEY = 'pet-share-platform-state-v1';

const createInitialState = () => ({
  requests: seedRequests,
  sitters: seedSitters,
});

const clone = (value) => JSON.parse(JSON.stringify(value));

export function loadState() {
  const rawState = localStorage.getItem(STORAGE_KEY);

  if (!rawState) {
    const state = createInitialState();
    saveState(state);
    return clone(state);
  }

  try {
    const parsed = JSON.parse(rawState);
    return {
      requests: Array.isArray(parsed.requests) ? parsed.requests : [],
      sitters: Array.isArray(parsed.sitters) ? parsed.sitters : [],
    };
  } catch {
    const state = createInitialState();
    saveState(state);
    return clone(state);
  }
}

export function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function resetState() {
  const state = createInitialState();
  saveState(state);
  return clone(state);
}
