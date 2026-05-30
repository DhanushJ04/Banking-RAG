import {
  useState,
  useEffect,
  useRef,
} from "react";

import { motion } from "framer-motion";

import { askQuestion } from "../services/api";

import MessageBubble from "./MessageBubble";

import TypingLoader from "./TypingLoader";

import ChatInput from "./ChatInput";


function ChatWindow({
  conversations,
  setConversations,
  activeConversation,
  activeChatId,
  setActiveChatId,
  createNewChat,
  documents,
}) {

  const [question, setQuestion] = useState("");

  const [selectedDocument, setSelectedDocument] = useState("");

  const [loadingChatId, setLoadingChatId] = useState(null);

  const messagesEndRef = useRef(null);

  const chatAreaRef = useRef(null);


  // =========================
  // AUTO SCROLL
  // =========================

  useEffect(() => {

    if (chatAreaRef.current) {
      chatAreaRef.current.scrollTo({
        top: chatAreaRef.current.scrollHeight,
        behavior: "smooth",
      });
    }

  }, [activeConversation?.messages, loadingChatId]);


  // =========================
  // SEND MESSAGE
  // =========================

  const handleSend = async () => {
    const trimmedQuestion = question.trim();
    if (!trimmedQuestion) return;

    setQuestion("");
    setLoadingChatId(activeChatId);

    const userMessage = {
      type: "user",
      text: trimmedQuestion,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    let targetChatId = activeChatId;

    if (!activeConversation) {
      const newChatId = Date.now();
      const newChat = {
        id: newChatId,
        title: trimmedQuestion.slice(0, 40) || "New Banking Chat",
        createdAt: new Date().toISOString(),
        messages: [userMessage],
      };

      setConversations([newChat, ...conversations]);
      setActiveChatId(newChatId);
      targetChatId = newChatId;
    } else {
      const updatedConversations = conversations.map((chat) => {
        if (chat.id === activeChatId) {
          return {
            ...chat,
            title:
              chat.messages.length === 0
                ? trimmedQuestion.slice(0, 40)
                : chat.title,
            messages: [...chat.messages, userMessage],
          };
        }
        return chat;
      });
      setConversations(updatedConversations);
    }

    try {
      const response = await askQuestion(trimmedQuestion, selectedDocument || null, activeConversation?.messages || []);

      // Simulate AI thinking delay
      await new Promise((resolve) => setTimeout(resolve, 800));

      const aiMessage = {
        type: "ai",
        text: response.answer,
        sources: response.sources || [],
        animate: true,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      setConversations((prevConversations) =>
        prevConversations.map((chat) => {
          if (chat.id === targetChatId) {
            return {
              ...chat,
              messages: [...chat.messages.map(
                (msg) => ({
                  ...msg,
                  animate: false,
                })
              ), aiMessage,],
            };
          }
          return chat;
        })
      );
    } catch (error) {
      console.error(error);
      const errorMessage = {
        type: "ai",
        text: "Sorry, I encountered an error while processing your request. Please check if the backend API is running correctly.",
        sources: [],
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      setConversations((prevConversations) =>
        prevConversations.map((chat) => {
          if (chat.id === targetChatId) {
            return {
              ...chat,
              messages: [...chat.messages, errorMessage],
            };
          }
          return chat;
        })
      );
    } finally {
      setLoadingChatId(null);
    }
  };


  return (

    <div className="
      flex-1
      h-full
      flex
      flex-col
      overflow-hidden
      relative
    ">

      {/* =========================
          BACKGROUND GLOW
      ========================= */}

      <div
        className="
          absolute
          top-0
          right-0

          w-[500px]
          h-[500px]

          bg-emerald-500/5

          blur-[120px]

          rounded-full

          pointer-events-none
        "
      />


      {/* =========================
          HEADER
      ========================= */}

      <div
        className="
          h-20
          min-h-20

          border-b
          border-white/10

          backdrop-blur-xl

          pl-20
          pr-4
          md:pl-8
          md:pr-8

          flex
          items-center
          justify-between
          gap-4

          bg-black/10

          relative
          z-10
        "
      >

        <div>

          <h2
            className="
              text-xl
              font-semibold
              text-white
            "
          >
            AI Banking Assistant
          </h2>

          <p
            className="
              text-sm
              text-gray-400
            "
          >
            RBI • KYC • AML • Loans • NPCI
          </p>

        </div>

        <select
          value={selectedDocument}
          onChange={(e) =>
            setSelectedDocument(
              e.target.value
            )
          }
          className="
            bg-white/5
            border
            border-white/10

            rounded-xl

            px-3
            py-1.5

            text-xs
            md:text-sm
            text-white

            w-auto
            max-w-[150px]
            md:max-w-[260px]
            truncate
          "
        >
          <option value="">
            Search All Documents
          </option>
          {documents?.map((doc) => (
            <option
              key={doc}
              value={doc}
            >
              {doc}
            </option>
          ))}
        </select>

      </div>


      {/* =========================
          CHAT AREA
      ========================= */}

      <div
        ref={chatAreaRef}
        className="
          flex-1
          overflow-y-auto

          px-4
          md:px-8

          py-8

          relative
          z-10
        "
      >

        <div
          className="
            max-w-5xl
            mx-auto
            space-y-8
          "
        >

          {/* EMPTY STATE */}
          {!activeConversation && (

            <motion.div

              initial={{
                opacity: 0,
                y: 30,
              }}

              animate={{
                opacity: 1,
                y: 0,
              }}

              className="
                min-h-full

                flex
                flex-col
                items-center
                justify-center

                text-center
              "
            >

              {/* HERO CARD */}
              <div
                className="
                  relative

                  overflow-hidden

                  bg-white/[0.04]

                  border
                  border-white/10

                  rounded-[36px]

                  p-10

                  backdrop-blur-2xl

                  max-w-5xl

                  shadow-2xl
                  shadow-black/30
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

                    pointer-events-none
                  "
                />


                <div className="relative z-10">

                  <h1
                    className="
                      text-5xl
                      md:text-6xl

                      font-bold

                      leading-tight

                      mb-6
                    "
                  >

                    Welcome to your

                    <span
                      className="
                        block

                        bg-gradient-to-r
                        from-emerald-400
                        to-cyan-400

                        bg-clip-text
                        text-transparent
                      "
                    >
                      AI Banking Assistant
                    </span>

                  </h1>

                  <p
                    className="
                      text-lg
                      text-gray-400

                      leading-relaxed

                      max-w-3xl
                      mx-auto
                    "
                  >

                    Ask intelligent questions about RBI regulations,
                    KYC compliance, AML policies, NRI banking,
                    fraud prevention, NPCI systems,
                    banking operations and compliance frameworks.

                  </p>


                  {/* Suggested Prompts */}

                  <div
                    className="
                      grid
                      md:grid-cols-2
                      gap-4

                      mt-10
                    "
                  >

                    {[
                      "What are RBI KYC rules for NRI customers?",

                      "Explain AML guidelines for Indian banks",

                      "How does NPCI UPI settlement work?",

                      "What documents are required for loan approval?",
                    ].map((prompt, index) => (

                      <button
                        key={index}

                        onClick={() =>
                          setQuestion(prompt)
                        }

                        className="
                          text-left

                          p-5

                          rounded-2xl

                          border
                          border-white/10

                          bg-white/[0.03]

                          hover:bg-emerald-500/5
                          hover:border-emerald-500/20

                          transition-all

                          backdrop-blur-xl
                        "
                      >

                        <p
                          className="
                            text-gray-300
                            leading-relaxed
                          "
                        >
                          {prompt}
                        </p>

                      </button>

                    ))}

                  </div>

                </div>

              </div>

            </motion.div>
          )}


          {/* =========================
              MESSAGES
          ========================= */}

          {activeConversation?.messages.map((message, index) => (

            <MessageBubble
              key={index}
              message={message}
            />

          ))}


          {/* =========================
              LOADING
          ========================= */}

          {activeConversation && loadingChatId === activeChatId && (<TypingLoader />)}

          <div ref={messagesEndRef} />

        </div>

      </div>


      {/* =========================
          INPUT
      ========================= */}

      <div className="relative z-10">

        <ChatInput
          question={question}
          setQuestion={setQuestion}
          handleSend={handleSend}
        />

      </div>

    </div>
  );
}

export default ChatWindow;