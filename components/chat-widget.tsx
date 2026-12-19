"use client"

import { useEffect, useRef, useState } from "react"
import { Bot, MessageCircle, Phone, Send, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

type Message = { id: string; role: "bot" | "user"; text: string }

const WHATSAPP = "https://wa.me/27796644820"
const PHONE = "tel:0796644820"

const intents: Array<{ test: RegExp; reply: string }> = [
  {
    test: /(hi|hello|hey|goeie|howzit)\b/,
    reply:
      "Hi! I'm the MARCLINK assistant. I can help with repair prices, our LCD shop, opening hours, warranty and bookings. What do you need?",
  },
  {
    test: /(lcd|screen|display|glass|part|price list|stock)/,
    reply:
      "Our LCD Shop has 120 parts in stock for Samsung, Huawei, iPhone and Mobicel — from R200 up to R2100. Open the Shop page to search your exact model, add it to your cart and we'll confirm stock.",
  },
  {
    test: /(book|booking|repair form|appointment|ticket|drop off)/,
    reply:
      "You can book in about a minute on our Repair Form page. It gives you a ticket number, and we phone you with a quote before any work starts.",
  },
  {
    test: /(price|cost|quote|how much|charge|fee|estimate)/,
    reply:
      "Screen repairs start around R200 for entry-level models and go up with the handset. Other repairs are quoted after we inspect the device — there are no hidden fees, and we always confirm the quote first.",
  },
  {
    test: /(hour|open|close|time|saturday|sunday|when)/,
    reply:
      "We're open Monday to Saturday, 8AM to 8PM. We're closed on Sundays.",
  },
  {
    test: /(where|address|location|direction|find you|mossel)/,
    reply:
      "You'll find us at 163 Adriaan Ave, Mossel Bay 6500 — in the Western Cape. We also do on-site visits and remote support.",
  },
  {
    test: /(warrant|guarantee|guaranteed)/,
    reply:
      "All repairs carry a 30-day guarantee, except water damage, LCD screens and software work, which carry no guarantee. Repairs not collected within 30 days may be sold to defray costs.",
  },
  {
    test: /(water|liquid|wet)/,
    reply:
      "Bring water-damaged devices in as soon as possible and don't charge them. Please note there's no guarantee on water damage repairs — we'll assess it and be honest about what's recoverable.",
  },
  {
    test: /(battery|charge|port|charging)/,
    reply:
      "Yes, we replace batteries and repair or replace charging ports on most phone and laptop models. Bring the device in for a free assessment.",
  },
  {
    test: /(data|lost|recover|backup|transfer)/,
    reply:
      "We recover data from phones, laptops and memory cards, and can set up secure cloud backups so it doesn't happen again.",
  },
  {
    test: /(laptop|pc|computer|windows|virus|slow)/,
    reply:
      "We handle laptop and desktop repairs: hardware upgrades, virus removal, OS installs and data recovery. Same-day service on most jobs.",
  },
  {
    test: /(tv|television|mount|wall)/,
    reply:
      "We do TV wall mounting, smart TV setup and picture calibration — at your home or office.",
  },
  {
    test: /(remote|online|wifi|wi-fi|network|router|internet)/,
    reply:
      "We offer remote support for software and network issues, plus Wi-Fi setup, router configuration and network troubleshooting on site.",
  },
  {
    test: /(contact|call|phone|whatsapp|number|email|speak|human|agent|talk)/,
    reply:
      "Call or WhatsApp us on 079 664 4820, or email info@marclink.co.za. A real technician will help you from there.",
  },
  {
    test: /(cipc|register|legit|trust|scam|company)/,
    reply:
      "MARCLINK TECHNOLOGIES has been serving Mossel Bay since 2016, is CIPC registered (2016/181633/07) and has completed over 5000 repairs.",
  },
  {
    test: /(thank|thanks|dankie|cheers)/,
    reply: "Only a pleasure! Anything else you'd like to know?",
  },
]

const fallback =
  "I'm not sure about that one. For anything specific, call or WhatsApp 079 664 4820 and a technician will help you straight away."

const quickReplies = ["LCD prices", "Book a repair", "Opening hours", "Warranty"]

const initialMessages: Message[] = [
  {
    id: "welcome",
    role: "bot",
    text: "Hi! I'm the MARCLINK assistant. Ask me about repairs, LCD parts, prices, hours or bookings.",
  },
]

let messageCounter = 0
const nextId = () => {
  messageCounter += 1
  return `m-${messageCounter}`
}

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [input, setInput] = useState("")
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isOpen) return
    const node = scrollRef.current
    if (node) node.scrollTop = node.scrollHeight
  }, [messages, isOpen])

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [isOpen])

  const send = (raw: string) => {
    const text = raw.trim()
    if (!text) return

    const reply = intents.find((intent) => intent.test.test(text.toLowerCase()))?.reply ?? fallback

    setMessages((current) => [
      ...current,
      { id: nextId(), role: "user", text },
      { id: nextId(), role: "bot", text: reply },
    ])
    setInput("")
  }

  return (
    <>
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-blue-600 px-5 py-3.5 text-white shadow-xl hover:bg-blue-700 transition-colors print:hidden"
          aria-label="Chat with our AI assistant"
        >
          <MessageCircle className="w-5 h-5" />
          <span className="font-semibold text-sm">Chat with our AI assistant!</span>
        </button>
      )}

      {isOpen && (
        <div
          role="dialog"
          aria-modal="false"
          aria-label="MARCLINK assistant"
          className="fixed bottom-5 right-5 z-50 flex w-[min(92vw,380px)] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl print:hidden"
        >
          <div className="flex items-center justify-between bg-blue-600 px-4 py-3 text-white">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
                <Bot className="w-5 h-5" />
              </span>
              <div>
                <p className="text-sm font-bold leading-tight">MARCLINK Assistant</p>
                <p className="text-[11px] text-blue-100 leading-tight">Instant answers · Mon-Sat 8AM-8PM</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-md p-1.5 hover:bg-white/20 transition-colors"
              aria-label="Close chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div ref={scrollRef} className="max-h-80 flex-1 space-y-3 overflow-y-auto bg-slate-50 p-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <p
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    message.role === "user"
                      ? "bg-blue-600 text-white rounded-br-sm"
                      : "bg-white text-gray-800 border border-gray-200 rounded-bl-sm"
                  }`}
                >
                  {message.text}
                </p>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-100 bg-white p-3">
            <div className="mb-2 flex flex-wrap gap-1.5">
              {quickReplies.map((reply) => (
                <button
                  key={reply}
                  type="button"
                  onClick={() => send(reply)}
                  className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-blue-700 hover:bg-blue-100 transition-colors"
                >
                  {reply}
                </button>
              ))}
            </div>

            <form
              onSubmit={(event) => {
                event.preventDefault()
                send(input)
              }}
              className="flex items-center gap-2"
            >
              <Input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Type your question…"
                aria-label="Your message"
                className="h-10"
              />
              <Button type="submit" size="icon" className="h-10 w-10 shrink-0 bg-blue-600 hover:bg-blue-700" aria-label="Send message">
                <Send className="w-4 h-4" />
              </Button>
            </form>

            <div className="mt-2 flex items-center justify-center gap-3 text-[11px]">
              <a href={PHONE} className="inline-flex items-center gap-1 font-semibold text-gray-600 hover:text-blue-600">
                <Phone className="w-3 h-3" /> 079 664 4820
              </a>
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-green-700 hover:text-green-800"
              >
                <MessageCircle className="w-3 h-3" /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
