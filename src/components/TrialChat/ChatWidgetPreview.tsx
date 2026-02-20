import React from 'react';
import { AgentConfig } from '../../hooks/useAgentConfig';
import { FONTS } from '../../data/mockData';
import './ChatWidgetPreview.css';

interface ChatWidgetPreviewProps {
    config: AgentConfig;
}

const PREVIEW_MESSAGES = [
    { role: 'agent', text: "Hello! I'm your AI assistant, trained on your website data. How can I help you today?" },
    { role: 'user', text: 'Can you tell me about your enterprise plans?' },
    {
        role: 'agent',
        text: 'Based on the data I\'ve indexed, we offer three tiers: Starter, Growth, and Enterprise — with custom API limits and dedicated support.',
    },
];

const ChatWidgetPreview: React.FC<ChatWidgetPreviewProps> = ({ config }) => {
    const font = FONTS.find(f => f.id === config.font)?.family ?? 'Inter, sans-serif';

    const getBubbleRadius = () => {
        switch (config.bubbleShape) {
            case 'sharp': return '6px';
            case 'pill': return '999px';
            default: return '18px';
        }
    };

    const bubblePx = 10 + (config.bubbleSize / 80) * 20;

    return (
        <div className="cwp" style={{ fontFamily: font }}>
            {/* Mac-like chrome bar */}
            <div className="cwp__chrome">
                <div className="cwp__chrome-dots">
                    <span className="cwp__dot cwp__dot--red" />
                    <span className="cwp__dot cwp__dot--yellow" />
                    <span className="cwp__dot cwp__dot--green" />
                </div>
                <div className="cwp__chrome-url">
                    <span className="material-symbols-outlined" style={{ fontSize: '0.7rem' }}>lock</span>
                    preview.agentflow.ai
                </div>
            </div>

            {/* Widget */}
            <div className="cwp__widget">
                {/* Widget header */}
                <div className="cwp__header" style={{ background: config.themeColor }}>
                    <div className="cwp__header-avatar" style={{ borderColor: 'rgba(255,255,255,0.3)' }}>
                        {config.agentName[0]?.toUpperCase() ?? 'A'}
                    </div>
                    <div className="cwp__header-info">
                        <p className="cwp__header-name">{config.agentName || 'AI Assistant'}</p>
                        <p className="cwp__header-status">
                            <span className="cwp__header-dot" />
                            Online · {config.tone.charAt(0).toUpperCase() + config.tone.slice(1)} Mode
                        </p>
                    </div>
                    <button className="cwp__close" aria-label="close">
                        <span className="material-symbols-outlined" style={{ fontSize: '1.1rem' }}>close</span>
                    </button>
                </div>

                {/* Messages */}
                <div className="cwp__messages">
                    {PREVIEW_MESSAGES.map((m, i) => (
                        <div key={i} className={`cwp__msg cwp__msg--${m.role}`}>
                            {m.role === 'agent' && (
                                <div className="cwp__msg-avatar" style={{ background: `${config.themeColor}22` }}>
                                    <span className="material-symbols-outlined" style={{ fontSize: '0.9rem', color: config.themeColor }}>smart_toy</span>
                                </div>
                            )}
                            <div
                                className={`cwp__bubble cwp__bubble--${m.role}`}
                                style={{
                                    borderRadius: getBubbleRadius(),
                                    fontSize: `${bubblePx}px`,
                                    background: m.role === 'user' ? config.themeColor : undefined,
                                }}
                            >
                                {m.text}
                            </div>
                        </div>
                    ))}
                    {/* Typing indicator */}
                    <div className="cwp__msg cwp__msg--agent">
                        <div className="cwp__msg-avatar" style={{ background: `${config.themeColor}22` }}>
                            <span className="material-symbols-outlined" style={{ fontSize: '0.9rem', color: config.themeColor }}>smart_toy</span>
                        </div>
                        <div className="cwp__bubble cwp__bubble--agent cwp__bubble--typing" style={{ borderRadius: getBubbleRadius() }}>
                            <span style={{ background: config.themeColor }} />
                            <span style={{ background: config.themeColor }} />
                            <span style={{ background: config.themeColor }} />
                        </div>
                    </div>
                </div>

                {/* Input */}
                <div className="cwp__input-bar">
                    <div className="cwp__input">
                        <input type="text" placeholder="Type a message..." readOnly />
                        <button style={{ background: config.themeColor }} aria-label="send">
                            <span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>send</span>
                        </button>
                    </div>
                    <p className="cwp__powered">Powered by AgentFlow ⚡</p>
                </div>
            </div>
        </div>
    );
};

export default ChatWidgetPreview;
