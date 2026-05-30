import {
  SendHorizonal,
  Sparkles,
} from "lucide-react";

import { motion } from "framer-motion";


function ChatInput({
  question,
  setQuestion,
  handleSend,
}) {

  return (

    <div
      className="
        p-5

        border-t
        border-white/5

        bg-gradient-to-t
        from-black/40
        to-transparent

        backdrop-blur-2xl
      "
    >

      <div
        className="
          max-w-5xl
          mx-auto
        "
      >

        <motion.div

          whileFocus={{ scale: 1.01 }}

          className="
            relative

            flex
            items-center
            gap-4

            bg-white/[0.05]

            border
            border-white/10

            rounded-[28px]

            px-5
            py-4

            backdrop-blur-2xl

            shadow-2xl
            shadow-black/20
          "
        >

          {/* Glow */}
          <div
            className="
              absolute
              inset-0

              rounded-[28px]

              bg-gradient-to-r
              from-emerald-500/5
              to-cyan-500/5

              pointer-events-none
            "
          />


          {/* Icon */}
          <div
            className="
              w-10
              h-10

              rounded-2xl

              bg-emerald-500/10

              flex
              items-center
              justify-center

              shrink-0
            "
          >

            <Sparkles
              size={18}
              className="text-emerald-400"
            />

          </div>


          {/* Input */}
          <input
            type="text"

            placeholder="Ask banking, RBI, KYC or compliance questions..."

            value={question}

            onChange={(e) =>
              setQuestion(e.target.value)
            }

            onKeyDown={(e) => {

              if (e.key === "Enter") {

                handleSend();
              }
            }}

            className="
              flex-1

              bg-transparent

              outline-none

              text-white

              placeholder:text-gray-500

              text-[15px]
            "
          />


          {/* Send */}
          <motion.button

            whileHover={{
              scale: 1.05,
            }}

            whileTap={{
              scale: 0.95,
            }}

            onClick={handleSend}

            className="
              w-14
              h-14

              rounded-2xl

              bg-gradient-to-r
              from-emerald-500
              to-cyan-500

              flex
              items-center
              justify-center

              text-black

              shadow-xl
              shadow-emerald-500/20
            "
          >

            <SendHorizonal size={20} />

          </motion.button>

        </motion.div>

      </div>

    </div>
  );
}

export default ChatInput;