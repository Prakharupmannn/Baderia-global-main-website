"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Maximize2, X } from "lucide-react";
import { routeRegistry } from "@/lib/chatbot/routeRegistry";
import ChatHeader from "./ChatHeader";
import ChatMessage from "./ChatMessage";
import QuickActions from "./QuickActions";
import ChatInput from "./ChatInput";
import NavigationPanel from "./NavigationPanel";
import TypingIndicator from "./TypingIndicator";
import { AiMascotOrb } from "./ChatLauncher";

const PARTICLES = [
  { top: "14%", left: "12%", size: "h-1 w-1", color: "bg-cyan-300/40", delay: "0s" },
  { top: "28%", left: "82%", size: "h-1.5 w-1.5", color: "bg-sky-400/35", delay: "1.1s" },
  { top: "52%", left: "22%", size: "h-1 w-1", color: "bg-[#E7C987]/35", delay: "0.6s" },
  { top: "68%", left: "74%", size: "h-1 w-1", color: "bg-cyan-200/40", delay: "1.8s" },
  { top: "82%", left: "38%", size: "h-1.5 w-1.5", color: "bg-blue-400/30", delay: "2.3s" },
];

export default function ChatWindow({
  config,
  messages,
  inputValue,
  isLoading,
  isMinimized,
  activeTab,
  currentPath,
  currentRouteTitle,
  onTabChange,
  onInputChange,
  onSendMessage,
  onNavigate,
  onSelectQuestion,
  onMinimize,
  onRestore,
  onClose,
  onReset,
}) {
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!isMinimized && activeTab === "chat") {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading, isMinimized, activeTab]);

  useEffect(() => {
    if (!isMinimized && activeTab === "chat") {
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 180);
      return () => clearTimeout(timer);
    }
  }, [isMinimized, activeTab]);

  if (isMinimized) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.94 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 rounded-full p-[1.5px] bg-gradient-to-r from-cyan-400 via-blue-500 to-[#E7C987] shadow-[0_14px_38px_rgba(6,182,212,0.32)]"
      >
        <div className="flex items-center gap-2 rounded-full bg-[#071126]/95 pl-2 pr-2 py-1.5 text-white backdrop-blur-xl">
          <button
            type="button"
            onClick={onRestore}
            className="flex items-center gap-2 text-left cursor-pointer group"
            aria-label="Restore AI Assistant window"
          >
            <span className="relative shrink-0">
              <AiMascotOrb size={32} />
              <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#071126] bg-emerald-400" />
            </span>
            <div className="pr-1">
              <p className="text-xs font-bold leading-tight text-white group-hover:text-cyan-200 transition-colors">
                {config.assistantName}
              </p>
              <p className="text-[10px] text-cyan-200/70 leading-tight">
                Tap to resume ({messages.length} msgs)
              </p>
            </div>
            <Maximize2 className="h-3.5 w-3.5 text-cyan-300 mr-1" />
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close AI Assistant"
            className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-white/75 hover:bg-[#A30D2D] hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.section
      role="dialog"
      aria-label={config.assistantName}
      initial={{ opacity: 0, y: 24, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.95 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-3 inset-x-3 sm:inset-x-auto sm:bottom-6 sm:right-6 z-50 rounded-[26px] p-[1.5px] bg-gradient-to-br from-cyan-400/80 via-[#A30D2D]/75 to-[#E7C987]/80 shadow-[0_24px_70px_rgba(0,0,0,0.62),0_0_36px_rgba(34,211,238,0.22)] h-[min(80dvh,590px)] sm:w-[400px] md:w-[415px] lg:w-[430px] 2xl:w-[465px] sm:h-[min(80vh,630px)] 2xl:h-[min(76vh,690px)]"
    >
      <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[24.5px] bg-gradient-to-b from-[#071126]/96 via-[#09142B]/96 to-[#160812]/96 backdrop-blur-2xl">
        {/* Subtle Floating Particles */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute -left-20 top-28 h-48 w-48 rounded-full bg-cyan-500/10 blur-3xl" />
          <div className="absolute -right-20 bottom-24 h-48 w-48 rounded-full bg-[#A30D2D]/15 blur-3xl" />
          {PARTICLES.map((p, idx) => (
            <span
              key={idx}
              style={{ top: p.top, left: p.left, animationDelay: p.delay }}
              className={`absolute rounded-full ${p.size} ${p.color} animate-pulse`}
            />
          ))}
        </div>

        {/* Header */}
        <ChatHeader
          title={config.assistantName}
          subtitle={config.assistantTagline}
          currentRouteTitle={currentRouteTitle}
          activeTab={activeTab}
          totalRoutes={routeRegistry.length}
          onTabChange={onTabChange}
          onMinimize={onMinimize}
          onClose={onClose}
          onReset={onReset}
        />

        {/* Body: AI Chat OR Explore Website Directory */}
        {activeTab === "directory" ? (
          <NavigationPanel
            currentPath={currentPath}
            onNavigate={onNavigate}
          />
        ) : (
          <>
            {/* Messages Feed */}
            <div className="relative flex-1 overflow-y-auto px-3.5 py-3.5 space-y-3.5 [scrollbar-width:thin] [scrollbar-color:rgba(34,211,238,0.4)_transparent]">
              {messages.map((msg) => (
                <ChatMessage
                  key={msg.id}
                  message={msg}
                  currentPath={currentPath}
                  onNavigate={onNavigate}
                />
              ))}
              {isLoading && <TypingIndicator />}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Navigation & Suggested Questions */}
            <QuickActions
              quickActions={config.quickActions}
              suggestedQuestions={config.suggestedQuestions}
              showSuggestions={messages.length <= 3}
              currentPath={currentPath}
              onNavigate={onNavigate}
              onSelectQuestion={onSelectQuestion}
              onOpenDirectory={() => onTabChange("directory")}
            />

            {/* Input Field */}
            <ChatInput
              value={inputValue}
              onChange={onInputChange}
              onSubmit={onSendMessage}
              disabled={isLoading}
              inputRef={inputRef}
            />
          </>
        )}
      </div>
    </motion.section>
  );
}
