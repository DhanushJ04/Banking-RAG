import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000",
});

// =========================
// CHAT
// =========================

export const askQuestion = async (
  question,
  selectedDocument = null,
  chatHistory = []
) => {

  const response = await API.post(
    "/chat",
    {
      question,
      selected_document:
        selectedDocument,
      
        chat_history:
          chatHistory,
    }
  );

  return response.data;
};


// =========================
// DOCUMENTS
// =========================

export const getDocuments = async () => {

  const response =
    await API.get("/documents");

  return response.data;
};


export const deleteDocument = async (
  filename
) => {

  const response =
    await API.delete(
      `/documents/${filename}`
    );

  return response.data;
};


// =========================
// PDF UPLOAD
// =========================

export const uploadPDF = async (
  file
) => {

  const formData =
    new FormData();

  formData.append(
    "file",
    file
  );

  const response =
    await API.post(
      "/upload-pdf",
      formData,
      {
        headers: {
          "Content-Type":
            "multipart/form-data",
        },
      }
    );

  return response.data;
};


// =========================
// ALIAS FOR DOCUMENT PANEL
// =========================

export const uploadDocument =
  uploadPDF;


// =========================
// SOURCE DATA
// =========================
export const getSourceChunk = async (
  file,
  page
) => {

  const response = await API.get(
    "/source",
    {
      params: {
        file,
        page,
      },
    }
  );

  return response.data;
};