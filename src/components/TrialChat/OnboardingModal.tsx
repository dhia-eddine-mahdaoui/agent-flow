import React from 'react';
import { AgentConfig } from '../../hooks/useAgentConfig';
import { generateEmbedCode } from '../../services/aiService';
import './OnboardingModal.css';

interface OnboardingModalProps {
    config: AgentConfig;
    onRestart: () => void;
}

const OnboardingModal: React.FC<OnboardingModalProps> = ({ config, onRestart }) => {
    const [copied, setCopied] = React.useState(false);

    const snippet = generateEmbedCode(config.agentId, config);

    const handleCopy = async () => {
        await navigator.clipboard.writeText(snippet);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const steps = [
        {
            icon: 'language',
            label: 'Website Indexed',
            desc: config.siteInfo
                ? `${config.siteInfo.pageCount} pages from ${config.siteInfo.domain}.`
                : 'Content scraped and vectorized.',
        },
        {
            icon: 'record_voice_over',
            label: 'Personality Configured',
            desc: `Tone: ${config.tone.charAt(0).toUpperCase() + config.tone.slice(1)} · Voice: ${config.voice} · ${config.language}`,
        },
        {
            icon: 'palette',
            label: 'Widget Styled',
            desc: `Theme: ${config.themeColor} · Font: ${config.font} · Bubble: ${config.bubbleShape}`,
        },
        {
            icon: 'chat',
            label: 'Trial Chat Complete',
            desc: 'Agent responding accurately to visitor questions.',
        },
    ];

    return (
        <div className="modal-overlay animate-fade-in">
            <div className="modal animate-scale-in">
                {/* Left: success log */}
                <div className="modal-left">
                    <div className="modal-left__header">
                        <span className="modal-badge">Setup Complete</span>
                        <h1>Your AI Agent is<br />Ready for Launch! 🚀</h1>
                        <p>Everything is configured. Your agent knows your website inside-out.</p>
                    </div>

                    <div className="modal-steps">
                        {steps.map((s, i) => (
                            <div key={i} className="modal-step animate-fade-up" style={{ animationDelay: `${i * 0.08}s` }}>
                                <div className="modal-step__icon" style={{ background: config.themeColor, boxShadow: `0 6px 20px ${config.themeColor}44` }}>
                                    <span className="material-symbols-outlined">check_circle</span>
                                </div>
                                <div>
                                    <h3>{s.label}</h3>
                                    <p>{s.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="modal-trust">
                        <div className="modal-trust__avatars">
                            {['A', 'B', 'C'].map(l => (
                                <div key={l} className="modal-trust__avatar" style={{ background: config.themeColor }}>
                                    {l}
                                </div>
                            ))}
                        </div>
                        <span>Join 12,400+ live agents deployed with AgentFlow.</span>
                    </div>
                </div>

                {/* Right: embed code */}
                <div className="modal-right">
                    <div className="modal-right__header">
                        <span className="material-symbols-outlined" style={{ color: config.themeColor }}>rocket_launch</span>
                        <h2>Final Step: Embed on your site</h2>
                    </div>
                    <p>
                        Copy and paste this snippet before the closing <code>&lt;/body&gt;</code> tag on{' '}
                        <strong>{config.siteInfo?.domain ?? 'your website'}</strong>.
                    </p>

                    <div className="modal-agent-id">
                        <span className="material-symbols-outlined" style={{ fontSize: '0.85rem', color: 'var(--primary)' }}>vpn_key</span>
                        <span>Agent ID: <code>{config.agentId}</code></span>
                    </div>

                    <div className="code-block">
                        <div className="code-block__bar">
                            <span>HTML · Script Tag</span>
                            <button onClick={handleCopy} className="code-block__copy">
                                <span className="material-symbols-outlined">{copied ? 'check' : 'content_copy'}</span>
                                {copied ? 'Copied!' : 'Copy Code'}
                            </button>
                        </div>
                        <pre>{snippet}</pre>
                    </div>

                    <div className="modal-actions">
                        <button
                            className="btn-cta"
                            style={{ background: config.themeColor, boxShadow: `0 8px 28px ${config.themeColor}44` }}
                        >
                            Launch Dashboard
                            <span className="material-symbols-outlined">arrow_forward</span>
                        </button>
                        <button className="btn-secondary" onClick={onRestart}>
                            Start New Demo
                            <span className="material-symbols-outlined">restart_alt</span>
                        </button>
                    </div>

                    <div className="modal-support">
                        <div className="support-btn" style={{ borderColor: `${config.themeColor}33` }}>
                            <div className="support-btn__icon" style={{ background: config.themeColor }}>
                                <span className="material-symbols-outlined">support_agent</span>
                                <span className="support-btn__notif" />
                            </div>
                            <div>
                                <p>Need integration help?</p>
                                <p>Our team is online now</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OnboardingModal;
