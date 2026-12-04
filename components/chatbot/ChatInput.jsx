"use client";

import { useState, useEffect, useRef } from "react";
import { Mic, MicOff, Send } from "lucide-react";

export default function ChatInput({
  value,
  onChange,
  onSubmit,
  disabled = false,
  inputRef,
}) {
  const [voiceSupported, setVoiceSupported] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      const SpeechRec =
        typeof window !== "undefined" &&
        (window.SpeechRecognition || window.webkitSpeechRecognition);
      if (SpeechRec) {
        setVoiceSupported(true);
      }
    }, 0);
    return () => {
      clearTimeout(timer);
      recognitionRef.current?.stop?.();
    };
  }, []);

  const toggleVoiceInput = () => {
    if (!voiceSupported || disabled) return;

    if (isListening) {
      recognitionRef.current?.stop?.();
      setIsListening(false);
      return;
    }

    const SpeechRec =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) return;

    try {
      const recognition = new SpeechRec();
      recognition.lang = "en-IN";
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onresult = (event) => {
        const transcript = event?.results?.[0]?.[0]?.transcript || "";
        if (transcript.trim()) {
          onChange(transcript.trim());
        }
      };
      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);

      recognitionRef.current = recognition;
      setIsListening(true);
      recognition.start();
    } catch {
      setIsListening(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (value.trim() && !disabled) {
        onSubmit(e);
      }
    }
  };

  return (
    <form
      onSubmit={onSubmit}
      className="shrink-0 border-t border-cyan-400/20 bg-[#050B1A]/95 p-2.5 sm:p-3"
    >
      <div className="flex items-center gap-1.5 rounded-2xl border border-cyan-400/25 bg-white/[0.06] px-3 py-1.5 focus-within:border-cyan-300/75 focus-within:bg-white/[0.09] focus-within:shadow-[0_0_20px_rgba(34,211,238,0.16)] transition-all">
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          maxLength={600}
          placeholder={
            isListening
              ? "Listening... speak now"
              : 'Ask anything or say "Show me the campus"...'
          }
          aria-label="Ask BGIEM AI Assistant"
          className="w-full bg-transparent py-1.5 text-[13px] text-white placeholder:text-white/45 focus:outline-none disabled:opacity-60"
        />

        {voiceSupported && (
          <button
            type="button"
            onClick={toggleVoiceInput}
            disabled={disabled}
            aria-label={isListening ? "Stop voice input" : "Start voice input"}
            title={isListening ? "Stop listening" : "Voice input"}
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-all cursor-pointer ${
              isListening
                ? "border-cyan-300 bg-cyan-400/25 text-cyan-200 animate-pulse"
                : "border-white/12 bg-white/[0.05] text-white/70 hover:border-cyan-400/45 hover:text-cyan-200"
            }`}
          >
            {isListening ? (
              <MicOff className="h-4 w-4" />
            ) : (
              <Mic className="h-4 w-4" />
            )}
          </button>
        )}

        <button
          type="submit"
          disabled={disabled || !value.trim()}
          aria-label="Send message"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 via-sky-500 to-blue-600 text-[#030B1A] shadow-[0_4px_16px_rgba(34,211,238,0.35)] transition-all hover:scale-105 hover:brightness-110 disabled:opacity-40 disabled:hover:scale-100 cursor-pointer disabled:cursor-not-allowed"
        >
          <Send className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}
