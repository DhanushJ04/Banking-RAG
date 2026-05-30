import { motion } from "framer-motion";

import {
  Bot,
  User,
} from "lucide-react";

import SourceCard from "./SourceCard";

import TypewriterText from "./TypewriterText";


function MessageBubble({ message }) {

  const isUser = message.type === "user";


  return (

    <motion.div

      initial={{
  opacity: 0,
  y: 40,
  scale: 0.98,
}}

animate={{
  opacity: 1,
  y: 0,
  scale: 1,
}}

transition={{
  duration: 0.35,
  ease: "easeOut",
}}
      className={`
        flex
        gap-4

        ${isUser
          ? "justify-end"
          : "justify-start"}
      `}
    >

      {/* =========================
          AI AVATAR
      ========================= */}

      {!isUser && (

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

            shrink-0
          "
        >

          <Bot
            size={20}
            className="text-black"
          />

        </div>
      )}


      {/* =========================
          MESSAGE CARD
      ========================= */}

      <motion.div

        whileHover={{
          scale: 1.01,
        }}

        className={`
          relative

          rounded-[28px]

          border

          backdrop-blur-2xl

          transition-all

          overflow-hidden

          ${isUser

            ? `
              max-w-2xl

              bg-gradient-to-r
              from-emerald-500
              to-emerald-400

              text-black

              border-emerald-300/20

              shadow-xl
              shadow-emerald-500/20
            `

            : `
              max-w-4xl

              bg-gradient-to-br
              from-white/[0.08]
              to-white/[0.03]

              border-white/10

              text-white

              shadow-2xl
              shadow-black/20
            `
          }
        `}
      >

        {/* Glow Effect */}
        {!isUser && (

          <div
            className="
              absolute
              inset-0

              bg-gradient-to-r
              from-emerald-500/5
              to-cyan-500/5

              opacity-50
            "
          />
        )}


        {/* =========================
            MESSAGE CONTENT
        ========================= */}

        <div className="relative z-10 p-6">

          {/* Message Text */}
          <div
            className="
              leading-8
              text-[15px]
            "
          >

            {isUser ? (

              <p className="whitespace-pre-wrap">
                {message.text}
              </p>

            ) : (

              <TypewriterText 
                text={message.text} 
                animate={message.animate} 
              />

            )}

          </div>


          {/* Timestamp */}
          <div
            className={`
              mt-5
              text-xs

              ${isUser
                ? "text-black/60"
                : "text-gray-500"}
            `}
          >

            {message.time}

          </div>


          {/* =========================
              SOURCES
          ========================= */}

          {message.sources &&
            message.sources.length > 0 && (

            <div className="mt-7">

              <div
                className="
                  flex
                  items-center
                  gap-2
                  mb-4
                "
              >

                <div
                  className="
                    w-2
                    h-2

                    rounded-full

                    bg-emerald-400
                  "
                />

                <p
                  className="
                    text-sm
                    font-semibold
                    text-emerald-400
                    tracking-wide
                  "
                >
                  Sources
                </p>

              </div>


              <div className="space-y-3">

                {message.sources.map(
                  (source, index) => (

                    <SourceCard
                      key={index}
                      source={source}
                    />

                  )
                )}

              </div>

            </div>
          )}

        </div>

      </motion.div>


      {/* =========================
          USER AVATAR
      ========================= */}

      {isUser && (

        <div
          className="
            w-11
            h-11

            rounded-2xl

            bg-white/10

            border
            border-white/10

            flex
            items-center
            justify-center

            shrink-0
          "
        >

          <User
            size={18}
            className="text-white"
          />

        </div>
      )}

    </motion.div>
  );
}

export default MessageBubble;