// src/utils/getBackendUrl.ts

export function getBackendUrl(path: string) {
    const baseUrl =
      process.env.NODE_ENV === "production"
        ? "https://api.studyhive.io/api/v1"
        : "http://localhost:8080/api/v1";
    // Ensure no double slashes
    return `${baseUrl}${path.startsWith("/") ? "" : "/"}${path}`;
  }