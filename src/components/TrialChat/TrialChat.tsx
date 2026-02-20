import React, { useState, useRef, useEffect } from 'react';
import { AgentConfig } from '../../hooks/useAgentConfig';
import { FONTS, TRIAL_MESSAGES_LIMIT } from '../../data/mockData';
import { generateResponse } from '../../services/aiService';
import OnboardingModal from './OnboardingModal';
import './TrialChat.css';

interface Message {
    id: number;
    role: 'user' | 'agent';
    text: string;
    time: string;
}

interface TrialChatProps {
    config: AgentConfig;
    onRestart: () => void;
}

function getTime() {
    return new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
}

const TrialChat: React.FC<TrialChatProps> = ({ config, onRestart }) => {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: 1,
            role: 'agent',
            text: `Hello! I'm ${config.agentName || 'your AI assistant'}${config.siteInfo ? `, trained on ${config.siteInfo.pageCount} pages from ${config.siteInfo.domain}` : ''}.  How can I help you today?`,
            time: getTime(),
        },
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [trialDone, setTrialDone] = useState(false);
    const [userMsgCount, setUserMsgCount] = useState(0);
    const historyRef = useRef<Array<{ role: 'user' | 'agent'; text: string }>>([]);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    const font = FONTS.find(f => f.id === config.font)?.family ?? 'Inter, sans-serif';

    const getBubbleRadius = () => {
        switch (config.bubbleShape) {
            case 'sharp': return '8px';
            case 'pill': return '999px';
            default: return '20px';
        }
    };

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isTyping]);

    const siteInfo = config.siteInfo ?? {
        url: config.sourceUrl || 'https://example.com',
        domain: 'example.com',
        pageCount: 40,
        topics: ['support', 'pricing', 'getting started'],
        title: 'Example',
    };

    const sendMessage = async () => {
        if (!input.trim() || isTyping || trialDone) return;

        const userText = input.trim();
        const userMsg: Message = { id: Date.now(), role: 'user', text: userText, time: getTime() };
        const newCount = userMsgCount + 1;

        historyRef.current.push({ role: 'user', text: userText });
        setMessages(p => [...p, userMsg]);
        setInput('');
        setUserMsgCount(newCount);
        setIsTyping(true);

        try {
            const responseText = await generateResponse(userText, config, siteInfo, historyRef.current);
            const agentMsg: Message = { id: Date.now() + 1, role: 'agent', text: responseText, time: getTime() };
            historyRef.current.push({ role: 'agent', text: responseText });
            setMessages(p => [...p, agentMsg]);
        } catch {
            const errMsg: Message = { id: Date.now() + 1, role: 'agent', text: "I encountered a slight issue. Please try again!", time: getTime() };
            setMessages(p => [...p, errMsg]);
        } finally {
            setIsTyping(false);
        }

        if (newCount >= TRIAL_MESSAGES_LIMIT) {
            setTimeout(() => setTrialDone(true), 800);
        }
    };

    const handleKey = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
    };

    const remaining = TRIAL_MESSAGES_LIMIT - userMsgCount;
    const progressPct = (userMsgCount / TRIAL_MESSAGES_LIMIT) * 100;

    return (
        <div className="trial-shell" style={{ fontFamily: font }}>
            {trialDone && <OnboardingModal config={config} onRestart={onRestart} />}

            <div className="trial-bg">
                <div className="trial-bg__blob trial-bg__blob--1" style={{ background: `radial-gradient(circle, ${config.themeColor}18 0%, transparent 70%)` }} />
                <div className="trial-bg__blob trial-bg__blob--2" />
            </div>

            {/* Topbar */}
            <header className="trial-topbar">
                <div className="trial-topbar__agent">
                    <div className="trial-topbar__avatar-wrap">
                        {config.avatarUrl
                            ? <img src={config.avatarUrl} alt="agent avatar" className="trial-topbar__avatar trial-topbar__avatar--img" />
                            : <div className="trial-topbar__avatar" style={{ background: config.themeColor }}>{config.agentName[0]?.toUpperCase() ?? 'A'}</div>
                        }
                        <span className="trial-topbar__online-ring" />
                    </div>
                    <div>
                        <p className="trial-topbar__name">{config.agentName || 'AI Assistant'}</p>
                        <p className="trial-topbar__status">
                            <span className="online-dot" />
                            {config.siteInfo ? `Trained on ${config.siteInfo.pageCount} pages · ${config.tone} mode` : 'Online · Ready'}
                        </p>
                    </div>
                </div>

                <div className="trial-meter">
                    <div className="trial-meter__label">
                        <span>Trial Messages</span>
                        <span className={remaining <= 2 ? 'trial-meter__count--warn' : ''}>
                            {userMsgCount} / {TRIAL_MESSAGES_LIMIT}
                        </span>
                    </div>
                    <div className="trial-meter__bar">
                        <div
                            className="trial-meter__fill"
                            style={{
                                width: `${progressPct}%`,
                                background: remaining <= 2 ? '#ef4444' : config.themeColor,
                                transition: 'width 0.5s ease, background 0.3s',
                            }}
                        />
                    </div>
                </div>

                <button className="trial-topbar__restart" onClick={onRestart} title="Restart demo">
                    <span className="material-symbols-outlined">restart_alt</span>
                </button>
            </header>

            {/* Messages */}
            <main className="trial-messages">
                {/* Context banner */}
                {config.siteInfo && (
                    <div className="trial-context-banner">
                        <span className="material-symbols-outlined" style={{ fontSize: '0.9rem', color: config.themeColor }}>verified</span>
                        <span>Indexed <strong>{config.siteInfo.pageCount} pages</strong> from <strong>{config.siteInfo.domain}</strong> — Ask me anything about their {config.siteInfo.topics[0]}, {config.siteInfo.topics[1]}, or {config.siteInfo.topics[2]}.</span>
                    </div>
                )}

                {messages.map(m => (
                    <div key={m.id} className={`trial-msg trial-msg--${m.role} animate-fade-up`}>
                        {m.role === 'agent' && (
                            <div className="trial-msg__avatar" style={{ background: `${config.themeColor}15` }}>
                                {config.avatarUrl
                                    ? <img src={config.avatarUrl} alt="agent" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
                                    : <span className="material-symbols-outlined" style={{ color: config.themeColor, fontSize: '1rem' }}>smart_toy</span>
                                }
                            </div>
                        )}
                        <div className="trial-msg__bubble-wrap">
                            <div
                                className={`trial-msg__bubble trial-msg__bubble--${m.role}`}
                                style={{
                                    borderRadius: getBubbleRadius(),
                                    background: m.role === 'user' ? config.themeColor : undefined,
                                    boxShadow: m.role === 'user' ? `0 4px 16px ${config.themeColor}44` : undefined,
                                }}
                            >
                                {m.text}
                            </div>
                            <span className="trial-msg__time">{m.time}</span>
                        </div>
                        {m.role === 'user' && (
                            <div className="trial-msg__avatar trial-msg__avatar--user">
                                <span className="material-symbols-outlined" style={{ fontSize: '1rem', color: '#94a3b8' }}>person</span>
                            </div>
                        )}
                    </div>
                ))}

                {isTyping && (
                    <div className="trial-msg trial-msg--agent animate-fade-up">
                        <div className="trial-msg__avatar" style={{ background: `${config.themeColor}15` }}>
                            {config.avatarUrl
                                ? <img src={config.avatarUrl} alt="agent" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
                                : <span className="material-symbols-outlined" style={{ color: config.themeColor, fontSize: '1rem' }}>smart_toy</span>
                            }
                        </div>
                        <div className="trial-msg__bubble trial-msg__bubble--agent trial-msg__bubble--typing" style={{ borderRadius: getBubbleRadius() }}>
                            <span style={{ background: config.themeColor }} />
                            <span style={{ background: config.themeColor }} />
                            <span style={{ background: config.themeColor }} />
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </main>

            {/* Input */}
            <footer className="trial-input-area">
                {!trialDone ? (
                    <div className="trial-input-wrap">
                        <input
                            ref={inputRef}
                            type="text"
                            placeholder={`Ask ${config.agentName || 'the AI'} anything about ${config.siteInfo?.domain ?? 'the website'}...`}
                            value={input}
                            onChange={e => setInput(e.target.value)}
                            onKeyDown={handleKey}
                            disabled={isTyping}
                            className="trial-input"
                            aria-label="Chat message input"
                        />
                        <button
                            className="trial-send-btn"
                            onClick={sendMessage}
                            disabled={!input.trim() || isTyping}
                            style={{ background: config.themeColor }}
                            aria-label="Send message"
                        >
                            <span className="material-symbols-outlined">send</span>
                        </button>
                    </div>
                ) : (
                    <div className="trial-over-bar">
                        <span className="material-symbols-outlined" style={{ color: config.themeColor }}>lock</span>
                        <span>Trial ended. See the embed instructions to deploy this agent on your website.</span>
                    </div>
                )}
                <p className="trial-footer-note">
                    {TRIAL_MESSAGES_LIMIT - userMsgCount > 0
                        ? `${TRIAL_MESSAGES_LIMIT - userMsgCount} trial messages remaining · Powered by AgentFlow`
                        : 'Trial complete · Contact us to deploy'}
                </p>
            </footer>
        </div>
    );
};

export default TrialChat;
