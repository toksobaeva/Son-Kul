/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { Sparkles, Send, Bot, User, Trash2, HelpCircle } from 'lucide-react';
import { Language, TRANSLATIONS } from '../translations';

interface AiGuideSectionProps {
  initialPrompt?: string;
  lang: Language;
}

export default function AiGuideSection({ initialPrompt, lang }: AiGuideSectionProps) {
  const t = TRANSLATIONS[lang];
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const starterPrompts = [
    t.prompt1,
    t.prompt2,
    t.prompt3,
    t.prompt4,
    t.prompt5
  ];

  // Set initial welcome message depending on the language
  useEffect(() => {
    setMessages([
      {
        id: 'welcome',
        role: 'model',
        text: t.chatWelcome,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  }, [lang]);

  // Trigger from outside prop change (e.g., clicking ask Ayana on a dish card)
  useEffect(() => {
    if (initialPrompt) {
      handleSendMessage(initialPrompt);
    }
  }, [initialPrompt]);

  // Scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed) return;

    // Create user message
    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: 'user',
      text: trimmed,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const chatHistoryForApi = [...messages, userMsg].map(m => ({
        role: m.role,
        text: m.text
      }));

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ messages: chatHistoryForApi }),
      });

      const data = await response.json();
      
      const replyMsg: ChatMessage = {
        id: `msg-reply-${Date.now()}`,
        role: 'model',
        text: data.text || data.error || "I am reflecting on the recipes of my grandmother. Let me gather my thoughts and brew some tea.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, replyMsg]);
    } catch (error) {
      console.error('Failed to communicate with the host API:', error);
      const errorMsg: ChatMessage = {
        id: `msg-error-${Date.now()}`,
        role: 'model',
        text: lang === 'kg' 
          ? "Кош келиңиз! Байланышта кичине катачылык болду, бирок улуттук каада-салт боюнча айта кетсем: биздин Беш-Бармактын камыры колго жайылат, Мантыбыз бууга гана бышат! Сапаттуу кызмат кылуу үчүн орнотууларды (Secrets) демдеп коюңуз."
          : lang === 'ru'
          ? "Кош келиниз! Произошел сбой связи (ошибка API), но позвольте заверить: наш Беш-Бармак готовится вручную из фермерского мяса, манты готовятся на пару, и мы ждем вас в Шарлотт! Пожалуйста, добавьте GEMINI_API_KEY в Secrets для полной работы."
          : "Kosh bolunuz! The spirits of the steppe are temporarily quiet (AI connection error). But as a traditional Kyrgyz host, let me assure you: our Besh-Barmak is hand-rolled and cooked with grass-fed meats, our Manty is steamed over cedar baskets, and we welcome you to Charlotte at 1220 East Blvd! Setup your GEMINI_API_KEY in Secrets if you would like to unlock my deeper story guides.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    const question = lang === 'kg' 
      ? "Аяна менен баарлашууну жаңыдан баштоону каалайсызбы?" 
      : lang === 'ru'
      ? "Хотите начать беседу с Аяной заново?"
      : "Would you like to start a fresh conversation with Ayana?";

    if (window.confirm(question)) {
      setMessages([
        {
          id: 'welcome-reset',
          role: 'model',
          text: lang === 'kg'
            ? "Кош келиңиздер! Боз үйдү жыйнап, самоорго жаңы чай демдеп койдум. Эмне жөнүндө сүйлөшөбүз, урматтуу конок?"
            : lang === 'ru'
            ? "Добро пожаловать обратно! Я уже прибрала юрту и заварила свежий самоварный чай. О чем побеседуем, уважаемый гость?"
            : "Kosh kelinizder! (Welcome back!) I've swept our Shyrdak felt mats and brewed a fresh pot of samovar black tea. What shall we discuss next, honored guest?",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }
  };

  return (
    <section id="ai-guide-section" className="py-12 max-w-4xl mx-auto">
      {/* Container Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden min-h-[620px]">
        
        {/* Left Column: Host Bio / Prompt Chips (md:col-span-4) */}
        <div className="md:col-span-4 bg-clay-900 text-white p-6 flex flex-col justify-between border-r border-clay-950/20 relative">
          {/* Background overlay */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/5 rounded-full blur-2xl pointer-events-none" />
          
          <div>
            {/* Host Avatar Info */}
            <div className="flex flex-col items-center text-center mb-6">
              <div className="w-20 h-20 rounded-full bg-gold-500/10 border-2 border-gold-500 flex items-center justify-center p-1 mb-3">
                <div className="w-full h-full rounded-full bg-gold-600 flex items-center justify-center font-serif text-2xl font-bold text-gold-50">
                  А
                </div>
              </div>
              <h3 className="font-serif text-lg font-bold text-gold-100">{t.hostTitle}</h3>
              <p className="text-xs text-clay-200 tracking-wide font-medium">
                {lang === 'kg' ? 'Башкы конок тосуучу жана жомокчу' : lang === 'ru' ? 'Главная Хозяйка и Рассказчица' : 'Head Host & Cultural Storyteller'}
              </p>
              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] mt-2 border border-emerald-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>{t.activeStatus}</span>
              </div>
            </div>

            <p className="text-xs text-gray-300 font-light leading-relaxed mb-6 text-center">
              {lang === 'kg' 
                ? "«Конок келсе кут келет» деп элибизде бекеринен айтылган эмес. Улуттук тамактар, боз үйдүн түзүлүшү же көчмөн тарыхы жөнүндө сураңыз!"
                : lang === 'ru'
                ? "«С гостем приходит благодать» — так говорят у нас. Спросите меня о рецептах, устройстве юрты или кочевом наследии!"
                : '"In Kyrgyzstan, we say: \'A guest is sent by God.\' Ask me anything about our dishes, traditional yurt structures, or nomadic heritage!"'}
            </p>

            <div className="h-[1px] w-full bg-clay-800 my-4" />

            {/* Quick Starter Chips */}
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3 flex items-center gap-1">
              <HelpCircle size={12} />
              <span>{lang === 'kg' ? 'Суроолор:' : lang === 'ru' ? 'Интересно спросить:' : 'Inquire About:'}</span>
            </h4>
            
            <div className="space-y-2">
              {starterPrompts.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => handleSendMessage(prompt)}
                  className="w-full text-left px-3.5 py-2.5 rounded-xl bg-clay-950/30 hover:bg-clay-950/60 border border-clay-800 hover:border-gold-500/30 text-xs text-gray-200 hover:text-white transition-all duration-200"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Reset button at bottom */}
          <button
            onClick={clearChat}
            className="w-full mt-6 py-2 rounded-xl bg-clay-950/20 hover:bg-red-950/40 hover:text-red-300 text-gray-400 text-xs font-semibold transition-all flex items-center justify-center gap-1.5"
          >
            <Trash2 size={12} />
            <span>{t.resetChat}</span>
          </button>
        </div>

        {/* Right Column: Chat History & Input (md:col-span-8) */}
        <div className="md:col-span-8 flex flex-col bg-gray-50/50">
          
          {/* Active Status header */}
          <div className="px-6 py-4 bg-white border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bot size={16} className="text-clay-500" />
              <span className="text-xs font-bold text-charcoal-900 uppercase tracking-wider">{t.aiHostTitle}</span>
            </div>
            <span className="text-[10px] font-mono text-gray-400">{t.aiModelName}</span>
          </div>

          {/* Message Area */}
          <div id="chat-scroller" className="flex-grow p-6 space-y-4 overflow-y-auto max-h-[460px] min-h-[400px]">
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  id={`chat-msg-${msg.id}`}
                  className={`flex gap-3 max-w-[85%] ${isUser ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
                >
                  {/* Avatar Icons */}
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    isUser ? 'bg-clay-100 text-clay-700' : 'bg-gold-100 text-gold-700'
                  }`}>
                    {isUser ? <User size={14} /> : <Bot size={14} />}
                  </div>

                  {/* Bubble */}
                  <div className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    isUser 
                      ? 'bg-clay-500 text-white shadow-sm' 
                      : 'bg-white text-gray-800 border border-gray-100 shadow-sm'
                  }`}>
                    <p className="whitespace-pre-line">{msg.text}</p>
                    <span className={`block text-[9px] mt-1.5 text-right ${
                      isUser ? 'text-white/70' : 'text-gray-400'
                    }`}>
                      {msg.timestamp}
                    </span>
                  </div>
                </div>
              );
            })}

            {/* Loading placeholder */}
            {isLoading && (
              <div id="chat-loading-indicator" className="flex gap-3 max-w-[80%] mr-auto">
                <div className="w-8 h-8 rounded-full bg-gold-100 text-gold-700 flex items-center justify-center flex-shrink-0">
                  <Bot size={14} />
                </div>
                <div className="bg-white rounded-2xl px-5 py-3 border border-gray-100 shadow-sm flex items-center gap-2">
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 bg-gold-500 rounded-full animate-bounce" />
                    <span className="w-1.5 h-1.5 bg-gold-500 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <span className="w-1.5 h-1.5 bg-gold-500 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                  <span className="text-xs text-gray-400 font-medium">{t.aiTeaLoading}</span>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-gray-100">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(input);
              }}
              className="flex gap-2"
            >
              <input
                id="chat-input-field"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t.chatPlaceholder}
                className="flex-grow px-4 py-3 bg-gray-50 border border-gray-200 focus:border-clay-500 focus:bg-white rounded-xl text-sm outline-none transition-all text-gray-800"
              />
              <button
                id="chat-send-btn"
                type="submit"
                className="p-3 bg-clay-500 hover:bg-clay-600 text-white rounded-xl transition-all shadow-md active:scale-95 flex items-center justify-center"
              >
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
        
      </div>
    </section>
  );
}
