import { createPortal } from "react-dom";
import { X } from "lucide-react";

function SourceModal({
  open,
  onClose,
  source,
}) {
  if (!open || !source) return null;

  const modalContent = (
    <div
      onClick={onClose}
      className="
        fixed
        inset-0
        bg-black/80
        backdrop-blur-md
        z-[9999]

        flex
        items-center
        justify-center
        p-4
      "
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="
          w-full
          max-w-4xl

          rounded-3xl
          border
          border-white/10
          bg-[#0b1220]
          shadow-2xl

          p-6
        "
      >
        <div
          className="
            flex
            items-center
            justify-between
            mb-6
          "
        >
          <div>
            <h2 className="text-xl font-semibold text-white tracking-wide">
              Source Chunk
            </h2>

            <p className="text-gray-400 text-sm mt-1">
              {source.file} • Page {source.page}
            </p>
          </div>

          <button
            onClick={onClose}
            className="
              text-gray-400
              hover:text-white
              hover:bg-white/10
              p-2
              rounded-xl
              transition-all
              duration-200
            "
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        <div
          className="
            max-h-[60vh]
            overflow-y-auto
            whitespace-pre-wrap
            break-words
            
            text-gray-200
            text-sm
            md:text-base
            leading-relaxed
            
            bg-black/30
            border
            border-white/5
            rounded-2xl
            p-5
            md:p-6
          "
        >
          {source.content}
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}

export default SourceModal;