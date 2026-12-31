/**
 * BoltMetrix AI API Service
 *
 * Ready for future integration with the Python + OpenCV + YOLO backend.
 * Configure the backend URL in `.env` using VITE_API_BASE_URL.
 */

export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'
).replace(/\/+$/, '');

const API_TIMEOUT_MS = Number(import.meta.env.VITE_API_TIMEOUT_MS) || 30000;

/**
 * Helper to perform fetch with timeout and structured errors.
 */
async function requestWithTimeout(url, options = {}) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), API_TIMEOUT_MS);

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    });

    if (!response.ok) {
      let detail = `Server responded with status ${response.status}`;
      try {
        const errorBody = await response.json();
        detail = errorBody.detail || errorBody.message || detail;
      } catch {
        // Response body is not JSON
      }
      const error = new Error(detail);
      error.status = response.status;
      throw error;
    }

    return await response.json();
  } catch (err) {
    if (err.name === 'AbortError') {
      throw new Error(
        `Request timed out after ${Math.round(API_TIMEOUT_MS / 1000)}s. Verify the backend server is responding.`
      );
    }
    if (err.name === 'TypeError') {
      const connError = new Error(
        `Unable to reach the inspection backend at ${API_BASE_URL}. Ensure the Python (OpenCV + YOLO) API server is running and CORS is enabled.`
      );
      connError.code = 'BACKEND_OFFLINE';
      throw connError;
    }
    throw err;
  } finally {
    clearTimeout(timeoutId);
  }
}

/**
 * Check backend health/status.
 * Expected endpoint: GET /api/health
 */
export async function checkBackendHealth() {
  return requestWithTimeout(`${API_BASE_URL}/api/health`, {
    method: 'GET',
    headers: { Accept: 'application/json' },
  });
}

/**
 * Send a bolt image to the backend for detection, view classification,
 * dimension measurement, and defect analysis.
 *
 * Expected endpoint: POST /api/inspect (multipart/form-data with field `file`)
 *
 * Expected response shape (JSON):
 * {
 *   inspectionId: string,
 *   timestamp: string,
 *   status: "PASS" | "FAIL",
 *   confidence: number, // 0 to 100
 *   boltType: string,
 *   view: "Top View" | "Side View" | "Bottom View",
 *   calibrated: boolean,
 *   dimensions: {
 *     outerDiameterMm?: number,
 *     innerDiameterMm?: number,
 *     hexWidthMm?: number,
 *     lengthMm?: number,
 *     pitchMm?: number
 *   },
 *   defects: Array<{ type: string, severity: "low"|"medium"|"high", description: string }>,
 *   summary: string,
 *   annotatedImageUrl?: string
 * }
 */
export async function inspectBoltImage(file) {
  if (!file) {
    throw new Error('No image file selected for inspection.');
  }

  const formData = new FormData();
  formData.append('file', file);

  return requestWithTimeout(`${API_BASE_URL}/api/inspect`, {
    method: 'POST',
    body: formData,
  });
}

/**
 * Fetch inspection history from backend (for future integration).
 * Expected endpoint: GET /api/inspections
 */
export async function fetchInspectionHistory(params = {}) {
  const query = new URLSearchParams(params).toString();
  const suffix = query ? `?${query}` : '';
  return requestWithTimeout(`${API_BASE_URL}/api/inspections${suffix}`, {
    method: 'GET',
    headers: { Accept: 'application/json' },
  });
}
