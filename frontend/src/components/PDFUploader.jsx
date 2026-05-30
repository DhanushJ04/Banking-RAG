import { useState } from "react";

import {
  Upload,
  Loader2,
} from "lucide-react";

import { uploadPDF } from "../services/api";

function PDFUploader({
  onUploadSuccess,
}) {

  const [uploading,
    setUploading] =
    useState(false);

  const handleUpload =
    async (event) => {

      const file =
        event.target.files[0];

      if (!file) return;

      setUploading(true);

      try {

        await uploadPDF(file);

        alert(
          "PDF uploaded successfully!"
        );

        onUploadSuccess?.();

      } catch (error) {

        console.error(error);

        alert(
          "Upload failed."
        );

      } finally {

        setUploading(false);
      }
    };

  return (

    <label
      className="
        flex
        items-center
        justify-center
        gap-2

        cursor-pointer

        bg-emerald-500
        hover:bg-emerald-400

        text-black

        rounded-xl

        px-4
        py-3

        font-medium

        transition-all
      "
    >

      {uploading ? (

        <Loader2
          size={18}
          className="animate-spin"
        />

      ) : (

        <Upload size={18} />

      )}

      Upload PDF

      <input
        type="file"
        accept=".pdf"

        onChange={
          handleUpload
        }

        hidden
      />

    </label>
  );
}

export default PDFUploader;