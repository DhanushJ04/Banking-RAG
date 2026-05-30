import { useState, useEffect } from "react";
import {
  Building2,
  Plus,
  MessageSquare,
  X,
  Trash2,
} from "lucide-react";

import { motion } from "framer-motion";


function Sidebar({
  conversations,
  setConversations,
  activeChatId,
  setActiveChatId,
  createNewChat,
  sidebarOpen,
  setSidebarOpen,
}) {

  // Detect mobile width dynamically to avoid layout translation on desktop
  const [isMobile, setIsMobile] = useState(() => typeof window !== "undefined" ? window.innerWidth < 768 : false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // =========================
  // DELETE CHAT
  // =========================

  const handleDelete = (chatId) => {

    const filtered = conversations.filter(
      (chat) => chat.id !== chatId
    );

    setConversations(filtered);

    if (activeChatId === chatId) {

      setActiveChatId(

        filtered.length
          ? filtered[0].id
          : null
      );
    }
  };


  return (
    <>

      {/* =========================
          MOBILE OVERLAY
      ========================= */}

      {sidebarOpen && (

        <div
          onClick={() =>
            setSidebarOpen(false)
          }

          className="
            fixed
            inset-0
            bg-black/60
            backdrop-blur-sm
            z-40
            md:hidden
          "
        />
      )}


      {/* =========================
          SIDEBAR
      ========================= */}

      <motion.div

        initial={{
          x: -100,
          opacity: 0,
        }}

        animate={{
          x: isMobile ? (sidebarOpen ? 0 : -320) : 0,
          opacity: 1,
        }}

        transition={{
          duration: 0.3,
        }}

        className={`
          fixed
          md:relative

          top-0
          left-0

          z-50
          md:z-0

          w-[280px]
          min-w-[280px]

          h-screen

          border-r
          border-white/10

          bg-gradient-to-b
          from-[#111827]/95
          via-[#0F172A]/95
          to-[#020617]/95

          backdrop-blur-2xl

          p-5

          flex
          flex-col

          transition-all

          ${sidebarOpen
            ? "translate-x-0"
            : "-translate-x-full"}

          md:translate-x-0
        `}
      >

        {/* =========================
            MOBILE CLOSE
        ========================= */}

        <button
          onClick={() =>
            setSidebarOpen(false)
          }

          className="
            md:hidden

            absolute
            top-5
            right-5

            text-gray-400
          "
        >

          <X size={22} />

        </button>


        {/* =========================
            LOGO
        ========================= */}

        <div className="
          flex
          items-center
          gap-4
          mb-10
        ">

          <div className="
            w-14
            h-14

            rounded-2xl

            bg-emerald-500/15

            flex
            items-center
            justify-center

            border
            border-emerald-500/20

            shadow-lg
            shadow-emerald-500/10
          ">

            <Building2
              className="text-emerald-400"
              size={26}
            />

          </div>

          <div>

            <h1 className="
              font-bold
              text-xl
              text-white
            ">
              Banking AI
            </h1>

            <p className="
              text-sm
              text-gray-400
            ">
              Knowledge Assistant
            </p>

          </div>
        </div>


        {/* =========================
            NEW CHAT BUTTON
        ========================= */}

        <button
          onClick={createNewChat}

          className="
            w-full

            flex
            items-center
            justify-center
            gap-2

            bg-gradient-to-r
            from-emerald-500
            to-emerald-400

            hover:scale-[1.02]

            transition-all
            duration-300

            rounded-2xl

            py-3

            font-semibold
            text-black

            mb-8

            shadow-xl
            shadow-emerald-500/20
          "
        >

          <Plus size={18} />

          New Chat

        </button>


        {/* =========================
            CHAT LIST
        ========================= */}

        <div className="
          flex-1
          overflow-y-auto
          pr-1
        ">

          <p className="
            text-xs
            uppercase
            tracking-[0.25em]

            text-gray-500

            mb-4
          ">
            Recent Chats
          </p>


          {/* EMPTY */}
          {conversations.length === 0 && (

            <p className="
              text-sm
              text-gray-500
            ">
              No conversations yet
            </p>
          )}


          {/* CHAT ITEMS */}
          {conversations.map((chat) => (

            <div
              key={chat.id}

              className={`
                group

                flex
                items-center
                gap-2

                rounded-2xl

                mb-2

                transition-all

                ${activeChatId === chat.id

                  ? `
                    bg-emerald-500/15
                    border
                    border-emerald-500/20
                  `

                  : `
                    hover:bg-white/5
                  `
                }
              `}
            >

              {/* CHAT BUTTON */}

              <button
                onClick={() => {

                  setActiveChatId(chat.id);

                  setSidebarOpen(false);
                }}

                className="
                  flex-1

                  text-left

                  flex
                  items-center
                  gap-3

                  p-3

                  rounded-2xl

                  overflow-hidden
                "
              >

                <MessageSquare
                  size={18}
                  className="text-gray-400"
                />

                <span className="
                  text-sm
                  text-gray-300
                  truncate
                ">
                  {chat.title}
                </span>

              </button>


              {/* DELETE BUTTON */}

              <button
                onClick={() =>
                  handleDelete(chat.id)
                }

                className="
                  opacity-0
                  group-hover:opacity-100

                  transition-all

                  pr-3

                  text-red-400
                  hover:text-red-300
                "
              >

                <Trash2 size={16} />

              </button>

            </div>
          ))}
        </div>


        {/* =========================
            FOOTER
        ========================= */}

        <div className="
          pt-4
          mt-4

          border-t
          border-white/10
        ">

          <p className="
            text-xs
            text-gray-500
          ">
            AI Banking Assistant v1.0
          </p>

        </div>

      </motion.div>

    </>
  );
}

export default Sidebar;