import api from "./api";

/**
 * Service to generate presentations via backend endpoint POST /api/presentations/generate
 */
export async function generatePresentation(formData) {
  const response = await api.post(
    "/api/presentations/generate",
    formData
  );
  return response.data;
}

/**
 * Service to regenerate a single slide via POST /api/presentations/regenerate-slide
 */
export async function regenerateSlide(requestData) {
  const response = await api.post(
    "/api/presentations/regenerate-slide",
    requestData
  );
  return response.data;
}

/**
 * Service to export the current presentation as a .pptx file via POST /api/presentations/export
 */
export async function exportPresentation(presentationData) {
  const response = await api.post(
    "/api/presentations/export",
    presentationData,
    { responseType: "blob" }
  );

  if (!(response.data instanceof Blob) || response.data.size === 0) {
    throw new Error("Received an empty PowerPoint file from export service.");
  }

  return response.data;
}

export default generatePresentation;
