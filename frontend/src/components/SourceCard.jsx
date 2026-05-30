import { useState } from "react";

import {
  FileText,
  ExternalLink,
} from "lucide-react";

import { motion } from "framer-motion";

import { getSourceChunk } from "../services/api";

import SourceModal from "./SourceModal";


function SourceCard({ source }) {

  const [open, setOpen] =
    useState(false);

  const [sourceData, setSourceData] =
    useState(null);

  const [loading, setLoading] =
    useState(false);


  const filename = source.file
    ?.split("\\")
    ?.pop();


  const handleViewSource =
    async () => {

      try {

        setLoading(true);

        const data =
          await getSourceChunk(
            filename,
            source.page
          );

        setSourceData(data);

        setOpen(true);

      } catch (error) {

        console.error(error);

      } finally {

        setLoading(false);
      }
    };


  return (
    <>
      <motion.div

        whileHover={{
          scale: 1.015,
        }}

        transition={{
          duration: 0.2,
        }}

        className="
          group

          relative

          overflow-hidden

          rounded-2xl

          border
          border-white/10

          bg-gradient-to-r
          from-black/30
          to-black/10

          backdrop-blur-xl

          p-4

          flex
          items-center
          justify-between

          transition-all

          hover:border-emerald-500/30
          hover:shadow-lg
          hover:shadow-emerald-500/10
        "
      >

        {/* Glow */}

        <div
          className="
            absolute
            inset-0

            bg-gradient-to-r
            from-emerald-500/5
            to-cyan-500/5

            opacity-0
            group-hover:opacity-100

            transition-all
          "
        />


        {/* LEFT */}

        <div
          className="
            relative
            z-10

            flex
            items-center
            gap-4
            min-w-0
          "
        >

          <div
            className="
              w-11
              h-11

              rounded-2xl

              bg-emerald-500/10

              border
              border-emerald-500/10

              flex
              items-center
              justify-center
              flex-shrink-0
            "
          >

            <FileText
              size={20}
              className="
                text-emerald-400
              "
            />

          </div>


          <div className="min-w-0">

            <p
              className="
                text-sm
                font-medium
                text-white
                truncate
                max-w-[160px]
                xs:max-w-[200px]
                sm:max-w-[300px]
                md:max-w-[400px]
              "
              title={filename}
            >
              {filename}
            </p>

            <p
              className="
                text-xs
                text-gray-400
                mt-1
              "
            >
              Page {source.page}
            </p>

          </div>

        </div>


        {/* RIGHT */}

        <button
          onClick={handleViewSource}
          disabled={loading}
          className="
            relative
            z-10

            flex
            items-center
            gap-2

            text-xs

            text-emerald-400

            hover:text-emerald-300

            transition-all
            flex-shrink-0
          "
        >

          <ExternalLink
            size={16}
          />

          {loading
            ? "Loading..."
            : "View"}

        </button>

      </motion.div>


      <SourceModal
        open={open}
        onClose={() =>
          setOpen(false)
        }
        source={sourceData}
      />
    </>
  );
}

export default SourceCard;