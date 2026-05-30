import {
  useState,
  useRef,
} from "react";
import {
  FileText,
  Trash2,
  Upload,
  Loader2,
  AlertCircle,
  X,
  FileCheck
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  deleteDocument,
  uploadDocument
} from "../services/api";

function DocumentPanel({documents, loadDocuments,}) {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const fileInputRef = useRef(null);


  // =========================
  // DELETE DOCUMENT
  // =========================
  const handleDelete = async (filename) => {
    try {
      await deleteDocument(filename);
      loadDocuments();
    } catch (error) {
      console.error("Delete failed", error);
    }
  };

  // =========================
  // FILE UPLOAD HANDLERS
  // =========================
  const handleUpload = async (file) => {
    if (!file) return;
    if (file.type !== "application/pdf") {
      setUploadError("Only PDF files are supported");
      setUploadSuccess(false);
      return;
    }

    setUploading(true);
    setUploadError(null);
    setUploadSuccess(false);

    try {
      const result = await uploadDocument(file);
      if (result.status === "success") {
        setUploadSuccess(true);
        await loadDocuments();
        // Hide success indicator after 3 seconds
        setTimeout(() => setUploadSuccess(false), 3000);
      } else {
        setUploadError(result.message || "Failed to upload document");
      }
    } catch (error) {
      console.error("Upload error", error);
      setUploadError(
        error.response?.data?.message || "Failed to upload document due to connection error"
      );
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      handleUpload(file);
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const file = e.dataTransfer?.files?.[0];
    if (file) {
      handleUpload(file);
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="flex flex-col h-full w-full p-5 overflow-hidden">
      {/* Header */}
      <div className="mb-6 shrink-0">
        <h3 className="font-semibold text-lg text-white">
          Knowledge Base
        </h3>
        <p className="text-xs text-gray-400 mt-1">
          Upload reference PDFs to contextually query the RAG
        </p>
      </div>

      {/* File Upload Area */}
      <div className="mb-6 shrink-0">
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept=".pdf"
          className="hidden"
        />

        <motion.div
          onDragEnter={handleDrag}
          onDragOver={handleDrag}
          onDragLeave={handleDrag}
          onDrop={handleDrop}
          onClick={triggerFileSelect}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          className={`
            border-2
            border-dashed
            rounded-2xl
            p-5
            text-center
            cursor-pointer
            transition-all
            duration-300
            relative
            overflow-hidden
            backdrop-blur-xl
            ${dragActive
              ? "border-emerald-400 bg-emerald-500/10"
              : "border-white/10 bg-white/[0.02] hover:border-emerald-500/30 hover:bg-emerald-500/5"}
          `}
        >
          <div className="flex flex-col items-center justify-center gap-2">
            {uploading ? (
              <>
                <Loader2 className="w-8 h-8 text-emerald-400 animate-spin" />
                <p className="text-sm font-medium text-emerald-400 mt-1">
                  Parsing and indexing PDF...
                </p>
              </>
            ) : uploadSuccess ? (
              <>
                <FileCheck className="w-8 h-8 text-emerald-400 animate-bounce" />
                <p className="text-sm font-medium text-emerald-400 mt-1">
                  Document uploaded!
                </p>
              </>
            ) : (
              <>
                <Upload className="w-8 h-8 text-gray-400 group-hover:text-emerald-400 transition-colors" />
                <p className="text-sm font-medium text-gray-300">
                  {dragActive ? "Drop PDF file here" : "Upload Reference PDF"}
                </p>
                <p className="text-xs text-gray-500">
                  Drag & drop or click to browse
                </p>
              </>
            )}
          </div>
        </motion.div>

        {/* Error Display */}
        <AnimatePresence>
          {uploadError && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mt-3 p-3 rounded-xl bg-red-500/10 border border-red-500/20 flex items-start gap-2.5 text-red-400 text-xs"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <div className="flex-1">
                <span className="font-semibold block mb-0.5">Upload Failed</span>
                {uploadError}
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setUploadError(null);
                }}
                className="text-red-400/70 hover:text-red-400"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Title Divider */}
      <div className="flex items-center gap-2 mb-4 shrink-0">
        <p className="text-xs uppercase tracking-wider text-gray-500 font-semibold">
          Indexed Documents ({documents.length})
        </p>
        <div className="flex-1 h-[1px] bg-white/5" />
      </div>

      {/* Scrollable Documents List */}
      <div className="flex-1 overflow-y-auto pr-1 space-y-2">
        {documents.length === 0 ? (
          <div className="text-center text-gray-500 py-10 text-sm italic">
            No indexed documents yet
          </div>
        ) : (
          documents.map((doc) => (
            <div
              key={doc}
              className="
                flex
                items-center
                justify-between
                bg-white/[0.02]
                border
                border-white/5
                rounded-2xl
                p-3
                hover:border-emerald-500/30
                hover:bg-emerald-500/5
                transition-all
                duration-300
              "
            >
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <FileText
                  size={16}
                  className="text-emerald-400 shrink-0"
                />
                <span
                  className="text-sm text-gray-300 truncate"
                  title={doc}
                >
                  {doc}
                </span>
              </div>

              <button
                onClick={() => handleDelete(doc)}
                className="
                  ml-3
                  text-red-400/80
                  hover:text-red-400
                  hover:bg-red-500/10
                  p-1.5
                  rounded-lg
                  transition-all
                "
                title="Delete document"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default DocumentPanel;