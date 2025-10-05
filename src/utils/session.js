// utils/session.js
export function createSession() {
  const sessionId =
    Date.now() + "-" + Math.random().toString(36).substring(2, 8);
  localStorage.setItem("sessionId", sessionId);
  localStorage.setItem(sessionId, JSON.stringify({})); // new empty JSON
  return sessionId;
}

export function getSessionId() {
  return localStorage.getItem("sessionId");
}
