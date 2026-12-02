'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useIndustryStore } from '@/stores/industryStore';
import { Bot, Send, User, Sparkles, AlertTriangle } from 'lucide-react';
import styles from './ai-companion.module.css';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

import { useIoTStore } from '@/stores/iotStore';

const SYSTEM_GREETING = (industry: string) => 
  `Hello! I'm ValorTwin AI, your industrial waste valorization assistant for **${industry}**. ` +
  `I am now connected to your live hardware data and can provide real-time insights based on your ESP32 sensors.\n\n` +
  `How can I assist you today?`;

export default function AICompanionPage() {
  const { industryConfig } = useIndustryStore();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (industryConfig && messages.length === 0) {
      setMessages([{
        id: 'greeting',
        role: 'assistant',
        content: SYSTEM_GREETING(industryConfig.name),
        timestamp: Date.now(),
      }]);
    }
  }, [industryConfig]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: input.trim(),
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    // Live API Call
    try {
      const iotState = useIoTStore.getState();
      const context = `
Industry: ${industryConfig?.name ?? 'Unknown'}
Connected to Hardware: ${iotState.isConnected ? 'YES' : 'NO'}
CO2 Level: ${iotState.co2_ppm ?? 'Unknown'} ppm
Pump Status: ${iotState.pump ? 'ON' : 'OFF'}
Hardware Approval: ${iotState.approval ? 'GRANTED' : 'DENIED'}
Emergency Stop: ${iotState.emergencyStop ? 'ACTIVE' : 'INACTIVE'}
System Status: ${iotState.status}
      `;

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input.trim(), context }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessages((prev) => [
          ...prev,
          {
            id: `ai-${Date.now()}`,
            role: 'assistant',
            content: data.message,
            timestamp: Date.now(),
          },
        ]);
      } else {
        throw new Error(data.error || 'Failed to fetch response');
      }
    } catch (error: any) {
      setMessages((prev) => [
        ...prev,
        {
          id: `error-${Date.now()}`,
          role: 'assistant',
          content: `**Error:** ${error.message}. Please check your connection or API key.`,
          timestamp: Date.now(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!industryConfig) return null;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-header__title">AI Companion</h1>
          <p className="page-header__subtitle">
            ValorTwin AI — your {industryConfig.shortName} industrial advisor
          </p>
        </div>
        <span className="status-badge status-badge--online"><Bot size={10} /> LIVE</span>
      </div>

      <div className={styles.chatContainer}>
        <div className={styles.chatMessages}>
          {messages.map((msg) => (
            <div key={msg.id} className={`${styles.message} ${styles[`message--${msg.role}`]}`}>
              <div className={styles.messageAvatar}>
                {msg.role === 'assistant' ? <Bot size={14} /> : <User size={14} />}
              </div>
              <div className={styles.messageContent}>
                <div className={styles.messageRole}>
                  {msg.role === 'assistant' ? 'ValorTwin AI' : 'You'}
                </div>
                <div className={styles.messageText}>
                  {msg.content.split('\n').map((line, i) => (
                    <p key={i} dangerouslySetInnerHTML={{ __html: line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/`(.*?)`/g, '<code>$1</code>') }} />
                  ))}
                </div>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className={`${styles.message} ${styles['message--assistant']}`}>
              <div className={styles.messageAvatar}><Sparkles size={14} /></div>
              <div className={styles.messageContent}>
                <div className={styles.typing}>
                  <span /><span /><span />
                </div>
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        <div className={styles.chatInput}>
          <input
            type="text"
            className="form-input"
            placeholder="Ask about waste conversion, process optimization, sustainability..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            disabled={isLoading}
          />
          <button className="btn btn--primary" onClick={handleSend} disabled={isLoading || !input.trim()}>
            <Send size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
