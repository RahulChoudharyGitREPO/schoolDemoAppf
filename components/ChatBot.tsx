"use client";

import { useState, useRef, useEffect } from "react";

interface Message {
  role: "bot" | "user";
  text: string;
}

const quickQuestions = [
  "Admission process?",
  "Fee structure?",
  "Transport facility?",
  "School timings?",
];

const botResponses: Record<string, string> = {
  admission:
    "Admissions for 2025-26 are open for classes Nursery to XI. You can apply online through our website or visit the school campus with the following documents:\n\n• Birth Certificate\n• Aadhar Card (Student & Parent)\n• Previous School Report Card\n• 2 Passport Size Photos\n\nFor more details, call us at 07033338888.",
  fee: "Our fee structure is designed to be affordable while maintaining high education standards. Fees vary by class. Please contact our admission office at 07033338888 or email admission@mountliterabarh.com for the detailed fee chart for your child's class.",
  transport:
    "We provide GPS-enabled school transport covering all major routes in Barh and surrounding areas including Bakhtiyarpur, Mokama, and Harnaut. Our buses are equipped with safety features and trained drivers. Route-wise details are available at the school office.",
  timing:
    "School timings:\n\n• Summer (Apr-Sep): 7:30 AM - 1:30 PM\n• Winter (Oct-Mar): 8:00 AM - 2:00 PM\n\nPre-Primary (Nursery-UKG): Half day\nClasses I-XII: Full day",
  scholarship:
    "We offer merit-based scholarships for outstanding students. Scholarships are available for:\n\n• Academic toppers\n• Sports achievers\n• Students from economically weaker sections\n\nContact the admission office for eligibility criteria.",
  cbse: "Mount Litera Zee School is affiliated to CBSE, New Delhi (Affiliation No. 330745). We follow the CBSE curriculum from Nursery to Class XII with a focus on holistic development through our Litera Octave methodology.",
  faculty:
    "We have 50+ experienced and qualified teachers. Our faculty includes postgraduates and PhDs across all subjects. Regular training programs ensure our teachers stay updated with modern teaching methodologies.",
  facility:
    "Our campus spread over 3 acres includes:\n\n• Smart Classrooms with interactive boards\n• Physics, Chemistry & Biology Labs\n• Computer Lab\n• Library with 5000+ books\n• Sports Ground\n• Art & Music Rooms\n• Medical Room\n• GPS-enabled Transport",
  contact:
    "You can reach us at:\n\n📞 Phone: 07033338888 / 07033339999\n📧 Email: admission@mountliterabarh.com\n📍 Address: 5th Milestone, NH-31, Achuara, Barh, Patna-803213\n\nOr chat with us on WhatsApp: 7033339999",
  hello:
    "Hello! 👋 Welcome to Mount Litera Zee School, Barh. I'm here to help you with information about admissions, facilities, academics, and more. How can I assist you today?",
  hi: "Hi there! 👋 Welcome to Mount Litera Zee School, Barh. How can I help you today? Feel free to ask about admissions, fees, facilities, or anything else!",
};

function getBotResponse(input: string): string {
  const lower = input.toLowerCase();

  if (lower.includes("hi") || lower.includes("hello") || lower.includes("hey"))
    return botResponses.hello;
  if (lower.includes("admission") || lower.includes("apply") || lower.includes("enroll") || lower.includes("process"))
    return botResponses.admission;
  if (lower.includes("fee") || lower.includes("cost") || lower.includes("price") || lower.includes("charge"))
    return botResponses.fee;
  if (lower.includes("transport") || lower.includes("bus") || lower.includes("route"))
    return botResponses.transport;
  if (lower.includes("timing") || lower.includes("time") || lower.includes("schedule") || lower.includes("hour"))
    return botResponses.timing;
  if (lower.includes("scholarship") || lower.includes("discount"))
    return botResponses.scholarship;
  if (lower.includes("cbse") || lower.includes("board") || lower.includes("curriculum") || lower.includes("affiliation"))
    return botResponses.cbse;
  if (lower.includes("teacher") || lower.includes("faculty") || lower.includes("staff"))
    return botResponses.faculty;
  if (lower.includes("facility") || lower.includes("lab") || lower.includes("library") || lower.includes("campus") || lower.includes("classroom"))
    return botResponses.facility;
  if (lower.includes("contact") || lower.includes("phone") || lower.includes("email") || lower.includes("address") || lower.includes("location"))
    return botResponses.contact;

  return "Thank you for your question! For detailed information, please contact our admission office:\n\n📞 07033338888\n📧 admission@mountliterabarh.com\n\nOr you can ask me about admissions, fees, transport, timings, facilities, or scholarships!";
}

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "bot",
      text: "Hello! 👋 I'm the MLZS virtual assistant. How can I help you today? You can ask about admissions, fees, facilities, and more!",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = { role: "user", text: text.trim() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Simulate typing delay
    setTimeout(() => {
      const response = getBotResponse(text);
      setMessages((prev) => [...prev, { role: "bot", text: response }]);
      setIsTyping(false);
    }, 800 + Math.random() * 700);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <>
      {/* Chat Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full shadow-2xl flex items-center justify-center transition-all duration-500 hover:scale-110 ${
          isOpen
            ? "bg-slate-600 hover:bg-slate-700 rotate-0"
            : "bg-primary-500 hover:bg-primary-600 animate-bounce-slow"
        }`}
        aria-label={isOpen ? "Close chat" : "Open chat"}
        style={!isOpen ? { animation: "chatBounce 2s ease-in-out infinite" } : {}}
      >
        {isOpen ? (
          <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            />
          </svg>
        )}

        {/* Notification dot */}
        {!isOpen && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white animate-pulse" />
        )}
      </button>

      {/* Chat label */}
      {!isOpen && (
        <div className="fixed bottom-[88px] right-6 z-50 bg-white rounded-xl shadow-lg px-4 py-2 text-sm font-medium text-primary-500 animate-fade-in-up border border-slate-100">
          <div className="absolute -bottom-2 right-6 w-4 h-4 bg-white border-r border-b border-slate-100 rotate-45" />
          Ask me anything! 💬
        </div>
      )}

      {/* Chat Window */}
      <div
        className={`fixed bottom-24 right-6 z-50 w-[360px] max-w-[calc(100vw-48px)] transition-all duration-500 ${
          isOpen
            ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
            : "opacity-0 translate-y-4 scale-95 pointer-events-none"
        }`}
      >
        <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col" style={{ height: "480px" }}>
          {/* Header */}
          <div className="bg-gradient-to-r from-primary-500 to-primary-700 p-4 shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5"
                  />
                </svg>
              </div>
              <div>
                <p className="text-white font-semibold text-sm">MLZS Assistant</p>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                  <p className="text-white/70 text-xs">Online • Typically replies instantly</p>
                </div>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} animate-msg-in`}
              >
                <div
                  className={`max-w-[80%] px-4 py-2.5 text-sm leading-relaxed whitespace-pre-line ${
                    msg.role === "user"
                      ? "bg-primary-500 text-white rounded-2xl rounded-br-md"
                      : "bg-white text-slate-700 rounded-2xl rounded-bl-md shadow-sm border border-slate-100"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {/* Typing indicator */}
            {isTyping && (
              <div className="flex justify-start animate-msg-in">
                <div className="bg-white px-4 py-3 rounded-2xl rounded-bl-md shadow-sm border border-slate-100">
                  <div className="flex items-center gap-1">
                    <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Questions */}
          {messages.length <= 1 && (
            <div className="px-4 py-2 bg-white border-t border-slate-100 shrink-0">
              <p className="text-[10px] text-slate-400 uppercase tracking-wider mb-2 font-medium">Quick Questions</p>
              <div className="flex flex-wrap gap-1.5">
                {quickQuestions.map((q) => (
                  <button
                    key={q}
                    onClick={() => sendMessage(q)}
                    className="text-xs bg-primary-50 text-primary-500 hover:bg-primary-500 hover:text-white px-3 py-1.5 rounded-full transition-all duration-300 font-medium"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <form onSubmit={handleSubmit} className="p-3 bg-white border-t border-slate-100 shrink-0">
            <div className="flex items-center gap-2">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 px-4 py-2.5 rounded-xl bg-slate-100 border border-transparent focus:border-primary-400 focus:bg-white focus:ring-2 focus:ring-primary-500/20 outline-none text-sm transition-all duration-300"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="w-10 h-10 rounded-xl bg-primary-500 hover:bg-primary-600 disabled:bg-slate-300 text-white flex items-center justify-center transition-all duration-300 shrink-0 disabled:cursor-not-allowed hover:shadow-lg active:scale-90"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
          </form>
        </div>
      </div>

      <style jsx>{`
        @keyframes chatBounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        @keyframes msgIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-msg-in {
          animation: msgIn 0.3s ease-out both;
        }
        .animate-fade-in-up {
          animation: msgIn 0.5s ease-out both;
        }
      `}</style>
    </>
  );
}
