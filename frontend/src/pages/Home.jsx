import {
  useState,
  useEffect,
} from "react";

import Sidebar from "../components/Sidebar";
import ChatWindow from "../components/ChatWindow";
import DocumentPanel from "../components/DocumentPanel";

import { getDocuments } from "../services/api";

import { Menu } from "lucide-react";
import { motion } from "framer-motion";

function Home() {

  // =========================
  // SIDEBAR STATE
  // =========================

  const [sidebarOpen, setSidebarOpen] = useState(false);

  // =========================
  // CONVERSATIONS
  // =========================

  const [conversations, setConversations] = useState(() => {

    const saved = localStorage.getItem(
      "banking_ai_chats"
    );

    return saved
      ? JSON.parse(saved)
      : [];
  });

  // =========================
  // ACTIVE CHAT
  // =========================

  const [activeChatId, setActiveChatId] = useState(() => {

    const saved = localStorage.getItem(
      "banking_ai_active_chat"
    );

    return saved
      ? JSON.parse(saved)
      : null;
  });

  // =========================
  // DOCUMENTS
  // =========================

  const [documents, setDocuments] = useState([]);

  // =========================
  // SAVE CONVERSATIONS
  // =========================

  useEffect(() => {

    localStorage.setItem(
      "banking_ai_chats",
      JSON.stringify(conversations)
    );

  }, [conversations]);

  // =========================
  // SAVE ACTIVE CHAT
  // =========================

  useEffect(() => {

    localStorage.setItem(
      "banking_ai_active_chat",
      JSON.stringify(activeChatId)
    );

  }, [activeChatId]);

  // =========================
  // AUTO SELECT FIRST CHAT
  // =========================

  useEffect(() => {

    if (
      conversations.length > 0 &&
      !activeChatId
    ) {

      setActiveChatId(
        conversations[0].id
      );
    }

  }, [conversations]);

  // =========================
  // LOAD DOCUMENTS ON START
  // =========================

  useEffect(() => {
    
    loadDocuments();

  }, []);

  // =========================
  // CREATE NEW CHAT
  // =========================

  const createNewChat = () => {

    const newChat = {

      id: Date.now(),

      title: "New Banking Chat",

      createdAt: new Date().toISOString(),

      messages: [],
    };

    setConversations((prev) => [

      newChat,

      ...prev,
    ]);

    setActiveChatId(newChat.id);

    setSidebarOpen(false);
  };

  // =========================
  // LOAD DOCUMENTS
  // =========================

  const loadDocuments = async () => {
    
    try {
      
      const data = await getDocuments();
      
      setDocuments(data.documents || []);

    } catch (error) {
      
      console.error(error);
    }
  };

  // =========================
  // ACTIVE CONVERSATION
  // =========================

  const activeConversation = conversations.find(

    (chat) => chat.id === activeChatId
  );

  return (

    <div
      className="
        h-screen
        w-full
        bg-[#050816]
        text-white
        overflow-hidden
        relative
      "
    >

      {/* BACKGROUND */}

      <div
        className="
          absolute
          inset-0
          bg-[radial-gradient(circle_at_top,#0f172a_0%,#050816_45%,#020617_100%)]
          pointer-events-none
        "
      />

      {/* EMERALD GLOW */}

      <motion.div

        animate={{
          x: [0, 40, 0],
          y: [0, -20, 0],
        }}

        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}

        className="
          absolute
          top-[-150px]
          left-[-120px]
          w-[500px]
          h-[500px]
          bg-emerald-500/10
          rounded-full
          blur-[140px]
        "
      />

      {/* CYAN GLOW */}

      <motion.div

        animate={{
          x: [0, -30, 0],
          y: [0, 30, 0],
        }}

        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
        }}

        className="
          absolute
          bottom-[-180px]
          right-[-120px]
          w-[500px]
          h-[500px]
          bg-cyan-500/10
          rounded-full
          blur-[140px]
        "
      />

      {/* CENTER GLOW */}

      <motion.div

        animate={{
          x: [0, 50, 0],
          y: [0, -40, 0],
        }}

        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}

        className="
          absolute
          top-1/3
          left-1/3
          w-[400px]
          h-[400px]
          bg-cyan-500/10
          blur-[140px]
          rounded-full
        "
      />

      {/* GRID */}

      <div
        className="
          absolute
          inset-0
          opacity-[0.03]
          [background-image:linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)]
          [background-size:50px_50px]
        "
      />

      {/* MOBILE MENU */}

      <motion.button

        whileTap={{
          scale: 0.9,
        }}

        whileHover={{
          scale: 1.05,
        }}

        onClick={() =>
          setSidebarOpen(true)
        }

        className="
          md:hidden
          absolute
          top-5
          left-5
          z-50
          bg-white/10
          border
          border-white/10
          backdrop-blur-xl
          p-3
          rounded-2xl
        "
      >

        <Menu size={20} />

      </motion.button>

      {/* MAIN LAYOUT */}

      <div
        className="
          relative
          flex
          h-full
          z-10
        "
      >

        {/* SIDEBAR */}

        <Sidebar
          conversations={conversations}
          setConversations={setConversations}
          activeChatId={activeChatId}
          setActiveChatId={setActiveChatId}
          createNewChat={createNewChat}
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
        />

        {/* CHAT */}

        <ChatWindow
  conversations={conversations}
  setConversations={setConversations}
  activeConversation={activeConversation}
  activeChatId={activeChatId}
  setActiveChatId={setActiveChatId}
  createNewChat={createNewChat}
  documents={documents}
/>

        {/* DOCUMENT PANEL */}

        <div
          className="
            hidden
            xl:block

            w-[320px]
            min-w-[320px]

            border-l
            border-white/10

            h-full
            overflow-hidden
          "
        >

          <DocumentPanel
            documents={documents}
            loadDocuments={loadDocuments}
          />

        </div>

      </div>

    </div>
  );
}

export default Home;