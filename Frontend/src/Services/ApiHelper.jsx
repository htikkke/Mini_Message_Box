const BASE_URL = "http://localhost:8000";

export default async function ApiRequest(endpoint, options = {}) {
  // fetch the data
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    credentials: "include",
    headers: {
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...options.headers,
    },
  });
  // change to json data
  const data = await response.json().catch(() => ({}));
  // If response is not ok , throw error
  if (!response.ok) {
    const error = new Error(
      data.message || `Request failed (${response.status})`,
    );
    error.status = response.status;
    throw error;
  }
  // return data
  return data;
}
