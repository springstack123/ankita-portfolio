// frontend/src/api/sendContact.js
const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

export async function sendContact({ name, email, message, website = "" }) {
  const res = await fetch(`${API}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, message, website }),
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok || !data.ok) {
    // `detail` is the debug reason from the server (remove on the server when deploying)
    throw new Error(
      data.detail
        ? `${data.error} (${data.detail})`
        : data.error || "Something went wrong."
    );
  }
  return data;
}