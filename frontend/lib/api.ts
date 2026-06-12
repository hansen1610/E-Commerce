/**
 * fetchSafe Utility (v5.2)
 * Ensures robust API communication with mandatory JSON validation and status checks.
 */
export async function fetchSafe<T>(url: string, options?: RequestInit): Promise<{
  success: boolean;
  data?: T;
  message?: string;
  status?: number;
}> {
  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options?.headers,
      },
    });

    const status = response.status;

    // 1. Handle non-JSON or error status pages (e.g. 404 HTML)
    const contentType = response.headers.get("content-type");
    if (!contentType || !contentType.includes("application/json")) {
      return {
        success: false,
        status,
        message: `Invalid server response: Expected JSON but received ${contentType || 'unknown'}. (Status: ${status})`,
      };
    }

    const result = await response.json();

    if (!response.ok) {
      return {
        success: false,
        status,
        message: result.message || result.error || `Request failed with status ${status}`,
        data: result.data || result,
      };
    }

    return {
      success: true,
      status,
      data: result.data || result,
      message: result.message,
    };
  } catch (error: any) {
    console.error(`[fetchSafe] Error fetching ${url}:`, error);
    return {
      success: false,
      message: error.message || "Network disruption: Unable to connect to backend engine.",
    };
  }
}

// Backward compatibility for legacy hooks
export const apiFetch = fetchSafe;
