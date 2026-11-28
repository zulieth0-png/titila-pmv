import { MessageCircle, RotateCcw, Send, Sparkles, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  extractKitRecommendation,
  getReplyWithMode,
  type ChatMessage,
} from '../lib/asesor';
import { type InstallationOption } from '../lib/calculator';

interface ChatAsesorProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onReserveKit: (kitLabel: string, installation?: InstallationOption) => void;
}

const SESSION_STORAGE_KEY = 'titila_asesor_messages_v1';
const BASIC_MODE_STORAGE_KEY = 'titila_asesor_basic_mode_v1';
const MAX_INPUT_LENGTH = 500;

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'welcome',
    role: 'assistant',
    content:
      '¡Hola! Soy el Asesor Arma tu kit de titila. Cuéntame qué espacio quieres iluminar (árbol, balcón, fachada o vitrina) y su medida en metros, o pregúntame por precios, instalación en Bogotá o garantía.',
    timestamp: 'Ahora',
  },
];

const QUICK_PROMPTS = [
  'Quiero decorar mi árbol',
  '¿Cuánto cuesta la instalación?',
  'Tengo un negocio',
] as const;

function isValidChatMessage(item: unknown): item is ChatMessage {
  if (typeof item !== 'object' || item === null || Array.isArray(item)) {
    return false;
  }
  const candidate = item as Record<string, unknown>;
  return (
    typeof candidate.id === 'string' &&
    candidate.id.length > 0 &&
    (candidate.role === 'user' || candidate.role === 'assistant') &&
    typeof candidate.content === 'string' &&
    candidate.content.trim().length > 0 &&
    typeof candidate.timestamp === 'string'
  );
}

function loadSessionMessages(): ChatMessage[] {
  try {
    const raw = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return INITIAL_MESSAGES;
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return INITIAL_MESSAGES;
    }
    const valid = parsed.filter(isValidChatMessage);
    return valid.length > 0 ? valid : INITIAL_MESSAGES;
  } catch {
    return INITIAL_MESSAGES;
  }
}

function loadSessionBasicMode(): boolean {
  try {
    return window.sessionStorage.getItem(BASIC_MODE_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function ChatAsesor({
  isOpen,
  onOpenChange,
  onReserveKit,
}: ChatAsesorProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(() =>
    loadSessionMessages(),
  );
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isBasicMode, setIsBasicMode] = useState<boolean>(() =>
    loadSessionBasicMode(),
  );
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      window.sessionStorage.setItem(
        SESSION_STORAGE_KEY,
        JSON.stringify(messages),
      );
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }, [messages]);

  useEffect(() => {
    try {
      if (isBasicMode) {
        window.sessionStorage.setItem(BASIC_MODE_STORAGE_KEY, 'true');
      } else {
        window.sessionStorage.removeItem(BASIC_MODE_STORAGE_KEY);
      }
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }, [isBasicMode]);

  useEffect(() => {
    if (isOpen && listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, isOpen, isTyping]);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim().slice(0, MAX_INPUT_LENGTH);
    if (!trimmed || isTyping) return;

    const now = new Date().toLocaleTimeString('es-CO', {
      hour: '2-digit',
      minute: '2-digit',
    });

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: trimmed,
      timestamp: now,
    };

    const nextHistory = [...messages, userMessage];
    setMessages(nextHistory);
    setInput('');
    setIsTyping(true);

    try {
      const { reply, isBasicMode: basic } = await getReplyWithMode(nextHistory);
      setIsBasicMode(basic);
      const botMessage: ChatMessage = {
        id: `bot-${Date.now() + 1}`,
        role: 'assistant',
        content: reply,
        timestamp: new Date().toLocaleTimeString('es-CO', {
          hour: '2-digit',
          minute: '2-digit',
        }),
      };
      setMessages((prev) => [...prev, botMessage]);
    } catch {
      setIsBasicMode(true);
    } finally {
      setIsTyping(false);
    }
  };

  const handleQuickPrompt = (prompt: string) => {
    onOpenChange(true);
    void sendMessage(prompt);
  };

  const handleClearConversation = () => {
    if (isTyping) return;
    setMessages(INITIAL_MESSAGES);
    setIsBasicMode(false);
    try {
      window.sessionStorage.removeItem(SESSION_STORAGE_KEY);
      window.sessionStorage.removeItem(BASIC_MODE_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    inputRef.current?.focus();
  };

  return (
    <>
      {/* Sección #asesor en la página */}
      <section
        id="asesor"
        className="border-b border-[#2B1B17]/10 bg-[#FAF6EF] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 rounded-3xl border border-[#2B1B17]/12 bg-[#2B1B17] p-6 text-[#FAF6EF] sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold text-[#E4C35A]">
                Asesor Arma tu kit
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
                ¿Dudas con tus medidas? Pregúntale al asesor al instante.
              </h2>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-[#FAF6EF]/80">
                Escríbele el espacio y los metros en lenguaje natural y calcula
                al momento cuántas luces o series necesitas, el precio estimado
                en Bogotá y detalles de instalación o garantía.
              </p>
              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => onOpenChange(true)}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#C9A227] px-6 py-3 text-base font-bold text-[#2B1B17] transition-colors hover:bg-[#E4C35A] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E4C35A]"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  Chatear con el asesor
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <p className="text-xs font-semibold text-[#FAF6EF]/70">
                Prueba una consulta rápida:
              </p>
              <div className="mt-3 flex flex-col gap-2.5">
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    disabled={isTyping}
                    onClick={() => handleQuickPrompt(prompt)}
                    className="flex min-h-[44px] items-center justify-between rounded-xl border border-[#FAF6EF]/15 bg-[#FAF6EF]/10 px-4 py-2.5 text-left text-sm font-medium text-[#FAF6EF] transition-colors hover:bg-[#FAF6EF]/20 disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E4C35A]"
                  >
                    <span>“{prompt}”</span>
                    <Send
                      className="h-4 w-4 shrink-0 text-[#E4C35A]"
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Widget flotante abajo a la derecha */}
      <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end sm:right-6 sm:bottom-6">
        {isOpen ? (
          <section
            aria-label="Asesor Arma tu kit"
            className="flex h-[min(500px,calc(100vh-5.5rem))] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-[#2B1B17]/15 bg-[#FAF6EF] shadow-2xl"
          >
            <header className="flex shrink-0 items-center justify-between gap-2 bg-[#7A1F2B] px-4 py-3 text-[#FAF6EF]">
              <div className="min-w-0">
                <h3 className="font-display text-base font-extrabold">
                  Asesor Arma tu kit
                </h3>
                <p className="text-xs text-[#FAF6EF]/80">
                  titila · Cálculo rápido y dudas
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  onClick={handleClearConversation}
                  disabled={isTyping}
                  aria-label="Limpiar conversación"
                  title="Limpiar conversación"
                  className="inline-flex h-9 items-center gap-1 rounded-lg px-2.5 text-xs font-semibold text-[#FAF6EF]/90 transition-colors hover:bg-[#5E151F] disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-[#E4C35A]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Limpiar</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenChange(false)}
                  aria-label="Cerrar Asesor Arma tu kit"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#FAF6EF] transition-colors hover:bg-[#5E151F] focus-visible:outline-2 focus-visible:outline-[#E4C35A]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </header>

            {isBasicMode && (
              <div
                role="status"
                className="flex shrink-0 items-center justify-between border-b border-[#C9A227]/40 bg-[#F2E9DB] px-4 py-1.5 text-xs font-semibold text-[#7A1F2B]"
              >
                <span>Estoy en modo básico</span>
                <span className="text-[11px] font-normal text-[#2B1B17]/75">
                  Respuestas locales
                </span>
              </div>
            )}

            <div
              ref={listRef}
              aria-live="polite"
              className="flex-1 space-y-3 overflow-y-auto bg-[#FAF6EF] p-4"
            >
              {messages.map((msg) => {
                const recommendation =
                  msg.role === 'assistant' && msg.id !== 'welcome'
                    ? extractKitRecommendation(msg.content)
                    : null;

                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      msg.role === 'user' ? 'items-end' : 'items-start'
                    }`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-line ${
                        msg.role === 'user'
                          ? 'bg-[#7A1F2B] text-[#FAF6EF]'
                          : 'border border-[#2B1B17]/12 bg-[#F2E9DB]/70 text-[#2B1B17]'
                      }`}
                    >
                      {msg.content.replace(/\*\*/g, '')}
                      {recommendation && (
                        <div className="mt-2.5 border-t border-[#2B1B17]/10 pt-2.5">
                          <button
                            type="button"
                            onClick={() =>
                              onReserveKit(
                                recommendation.kitLabel,
                                recommendation.installation,
                              )
                            }
                            className="inline-flex min-h-[36px] w-full items-center justify-center gap-1.5 rounded-xl bg-[#C9A227] px-3 py-1.5 text-xs font-bold text-[#2B1B17] transition-colors hover:bg-[#E4C35A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A1F2B]"
                          >
                            <Sparkles
                              className="h-3.5 w-3.5 text-[#7A1F2B]"
                              aria-hidden="true"
                            />
                            <span>Reservar este kit</span>
                          </button>
                        </div>
                      )}
                    </div>
                    <span className="mt-1 text-[11px] text-[#2B1B17]/55">
                      {msg.timestamp}
                    </span>
                  </div>
                );
              })}
              {isTyping && (
                <div className="flex items-start">
                  <div className="rounded-2xl border border-[#2B1B17]/12 bg-[#F2E9DB]/70 px-3.5 py-2 text-xs font-medium text-[#2B1B17]/75">
                    escribiendo…
                  </div>
                </div>
              )}
            </div>

            {/* Sugerencias rápidas dentro del chat */}
            <div className="flex shrink-0 gap-1.5 overflow-x-auto border-t border-[#2B1B17]/10 bg-[#F2E9DB]/70 px-3 py-2">
              {QUICK_PROMPTS.map((q) => (
                <button
                  key={q}
                  type="button"
                  disabled={isTyping}
                  onClick={() => void sendMessage(q)}
                  className="shrink-0 rounded-lg border border-[#2B1B17]/15 bg-[#FAF6EF] px-2.5 py-1 text-xs font-medium text-[#2B1B17] transition-colors hover:border-[#7A1F2B] hover:text-[#7A1F2B] disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#7A1F2B]"
                >
                  {q}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                void sendMessage(input);
              }}
              className="flex shrink-0 items-center gap-2 border-t border-[#2B1B17]/10 bg-[#FAF6EF] p-3"
            >
              <label htmlFor="asesor-chat-input" className="sr-only">
                Escribe tu consulta para el asesor
              </label>
              <input
                ref={inputRef}
                id="asesor-chat-input"
                type="text"
                maxLength={MAX_INPUT_LENGTH}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ej: Árbol de 2 m con instalación"
                className="min-h-[40px] flex-1 rounded-xl border border-[#2B1B17]/15 bg-[#F2E9DB]/45 px-3 py-2 text-sm text-[#2B1B17] placeholder:text-[#2B1B17]/45 focus:border-[#7A1F2B] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#7A1F2B]"
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                aria-label="Enviar mensaje al asesor"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#7A1F2B] text-[#FAF6EF] transition-colors hover:bg-[#5E151F] disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A227]"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </section>
        ) : (
          <button
            type="button"
            onClick={() => onOpenChange(true)}
            aria-expanded={false}
            aria-label="Asesor Arma tu kit"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-2xl bg-[#7A1F2B] px-4 py-3 text-sm font-bold text-[#FAF6EF] shadow-lg transition-colors hover:bg-[#5E151F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A227]"
          >
            <MessageCircle className="h-5 w-5 text-[#E4C35A]" aria-hidden="true" />
            <span className="whitespace-nowrap">Asesor Arma tu kit</span>
          </button>
        )}
      </div>
    </>
  );
}
