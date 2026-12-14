'use client';

import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, Sparkles, PhoneCall } from 'lucide-react';

interface Message {
  id: number;
  sender: 'bot' | 'user';
  text: string;
}

const QUICK_REPLIES = [
  'Book a Maid / Cook',
  'Elderly Care Plans',
  'Pricing & Timings',
  'Talk to Support',
];

function getBotReply(input: string): string {
  const q = input.toLowerCase();
  if (q.includes('maid') || q.includes('cook') || q.includes('book') || q.includes('clean')) {
    return 'We provide background-verified Maids, Cooks, and Housekeeping staff for part-time, full-time, or 24-hr live-in plans. Click "Book a Service" in the header or message us on WhatsApp to schedule within 24–48 hours!';
  }
  if (q.includes('elder') || q.includes('senior') || q.includes('patient') || q.includes('nanny') || q.includes('baby')) {
    return 'Our Elderly Caretakers and Nannies offer compassionate 12-hour day/night shifts and 24-hour live-in care. All staff are police and document verified.';
  }
  if (q.includes('price') || q.includes('cost') || q.includes('timing') || q.includes('plan')) {
    return 'Pricing is transparent and depends on duty hours (part-time, 12-hr, or 24-hr live-in) and service type—with zero hidden fees. Share your requirement on WhatsApp for an instant quote!';
  }
  if (q.includes('support') || q.includes('talk') || q.includes('call') || q.includes('contact')) {
    return 'You can reach our care coordinators directly on WhatsApp using the green button below, or call us anytime for immediate assistance.';
  }
  return 'Thank you for reaching out to Sunway Home Service! Would you like help with Maid/Cook services, Elderly Care, Babysitting, or Pricing?';
}

export default function FloatingSupport({
  whatsappNumber = '15552345678',
}: {
  whatsappNumber?: string;
}) {
  const [chatOpen, setChatOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      sender: 'bot',
      text: 'Hi! Welcome to Sunway Home Service. How can I help you today?',
    },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, chatOpen]);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg: Message = { id: Date.now(), sender: 'user', text: trimmed };
    const botMsg: Message = {
      id: Date.now() + 1,
      sender: 'bot',
      text: getBotReply(trimmed),
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  const waUrl = `https://wa.me/${whatsappNumber.replace(/[^\d]/g, '')}?text=${encodeURIComponent(
    'Hello Sunway Home Service, I would like to inquire about your home care services.'
  )}`;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {/* Chatbot Window */}
      {chatOpen && (
        <div className="w-[330px] sm:w-[360px] rounded-2xl border border-[#E9E1D5] bg-white shadow-2xl shadow-[#082B50]/20 overflow-hidden flex flex-col">
          {/* Header */}
          <div className="bg-[#082B50] text-white px-4 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#D99A20] text-[#082B50] flex items-center justify-center shrink-0">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold leading-tight">Sunway Assistant</p>
                <p className="text-[11px] text-emerald-300 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
                  Online • Instant Help
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setChatOpen(false)}
              className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Close chat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="p-4 h-72 overflow-y-auto space-y-3 bg-[#FDFBF7]">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-[#082B50] text-white rounded-br-sm'
                      : 'bg-white border border-[#E9E1D5] text-[#263448] rounded-bl-sm shadow-xs'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          {/* Quick Replies */}
          <div className="px-3 py-2 bg-white border-t border-[#E9E1D5] flex flex-wrap gap-1.5">
            {QUICK_REPLIES.map((qr) => (
              <button
                key={qr}
                type="button"
                onClick={() => sendMessage(qr)}
                className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#F7F0E6] text-[#082B50] hover:bg-[#D99A20] hover:text-[#082B50] transition-colors"
              >
                {qr}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="p-2.5 bg-white border-t border-[#E9E1D5] flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question..."
              className="flex-1 text-sm px-3 py-2 rounded-xl border border-[#E9E1D5] bg-[#FDFBF7] text-[#082B50] focus:outline-none focus:border-[#D99A20]"
            />
            <button
              type="submit"
              className="w-9 h-9 rounded-xl bg-[#D99A20] hover:bg-[#c58918] text-[#082B50] flex items-center justify-center shrink-0 transition-colors"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Action Buttons */}
      <div className="flex items-center gap-3">
        {/* WhatsApp Button */}
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          title="Chat on WhatsApp"
          className="group relative w-13 h-13 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-lg shadow-[#25D366]/35 flex items-center justify-center hover:scale-105 transition-all"
        >
          <svg
            viewBox="0 0 32 32"
            fill="currentColor"
            className="w-7 h-7"
            aria-hidden="true"
          >
            <path d="M16.002 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.353.615 4.652 1.784 6.678L2.56 29.44l6.924-1.816A13.28 13.28 0 0 0 16.002 29.333c7.362 0 13.333-5.973 13.333-13.333S23.364 2.667 16.002 2.667zm7.768 18.894c-.327.92-1.908 1.758-2.642 1.868-.675.102-1.53.144-2.469-.155-.569-.18-1.3-.422-2.238-.827-3.936-1.7-6.506-5.676-6.702-5.938-.196-.262-1.6-2.129-1.6-4.06 0-1.932 1.012-2.88 1.372-3.273.36-.393.785-.491 1.047-.491.262 0 .524.003.753.014.242.012.566-.092.885.675.327.785 1.113 2.716 1.211 2.912.098.196.164.425.033.687-.131.262-.196.425-.393.655-.196.229-.413.512-.589.687-.196.196-.401.409-.172.802.229.393 1.018 1.68 2.186 2.722 1.501 1.339 2.767 1.754 3.16 1.95.393.196.622.164.851-.098.229-.262.982-1.146 1.244-1.539.262-.393.524-.327.884-.196.36.131 2.291 1.081 2.684 1.277.393.196.655.295.753.458.098.164.098.95-.229 1.87z" />
          </svg>
        </a>

        {/* Chatbot Toggle Button */}
        <button
          type="button"
          onClick={() => setChatOpen((prev) => !prev)}
          aria-label="Open Sunway Assistant"
          title="Chat with Sunway Assistant"
          className="w-13 h-13 rounded-full bg-[#082B50] hover:bg-[#0d3b6e] text-[#D99A20] border-2 border-[#D99A20]/50 shadow-lg shadow-[#082B50]/30 flex items-center justify-center hover:scale-105 transition-all"
        >
          {chatOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
        </button>
      </div>
    </div>
  );
}
