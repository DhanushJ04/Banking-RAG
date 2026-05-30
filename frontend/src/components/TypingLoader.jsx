import { motion } from "framer-motion";

import { Bot } from "lucide-react";


function TypingLoader() {

  return (

    <div
      className="
        flex
        gap-4
        items-start
      "
    >

      {/* AI Avatar */}
      <div
        className="
          w-11
          h-11

          rounded-2xl

          bg-gradient-to-br
          from-emerald-500
          to-cyan-500

          flex
          items-center
          justify-center

          shadow-lg
          shadow-emerald-500/20
        "
      >

        <Bot
          size={20}
          className="text-black"
        />

      </div>


      {/* Loader Card */}
      <div
        className="
          bg-gradient-to-br
          from-white/[0.08]
          to-white/[0.03]

          border
          border-white/10

          backdrop-blur-2xl

          rounded-[28px]

          px-6
          py-5

          shadow-2xl
          shadow-black/20
        "
      >

        <div
          className="
            flex
            items-center
            gap-3
          "
        >

          {[0, 1, 2].map((dot) => (

            <motion.div
              key={dot}

              animate={{
                y: [0, -6, 0],
                opacity: [0.3, 1, 0.3],
              }}

              transition={{
                duration: 0.8,
                repeat: Infinity,
                delay: dot * 0.15,
              }}

              className="
                w-3
                h-3

                rounded-full

                bg-emerald-400
              "
            />

          ))}

          <span
            className="
              text-sm
              text-gray-400
              ml-2
            "
          >
            AI is analyzing banking documents...
          </span>

        </div>

      </div>

    </div>
  );
}

export default TypingLoader;