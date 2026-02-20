import React, { useRef, useState } from 'react';
import { parseUrl } from '../../services/aiService';
import './LandingPage.css';

interface LandingPageProps {
    onSubmit: (url: string, description: string) => void;
}

const FEATURES = [
    { icon: 'language', title: 'Scrape Any Website', desc: 'Point to any URL. Our crawler indexes your pages, docs, and FAQs automatically in real time.' },
    { icon: 'tune', title: 'Deep Customization', desc: 'Choose fonts, colors, tones, voices, and bubble shapes — every visual aspect is yours to control.' },
    { icon: 'smart_toy', title: 'Context-Aware AI', desc: 'Powered by the latest LLMs, your agent understands visitors\' intent and replies with precision from your content.' },
    { icon: 'bolt', title: 'Instant Deployment', desc: 'Copy a single script tag and your AI widget is live on any website within seconds.' },
];

const STEPS = [
    { num: '01', title: 'Enter your URL', desc: 'Paste your website or documentation URL and describe your agent\'s goal.' },
    { num: '02', title: 'Customize while we scrape', desc: 'While our AI indexes your site, set the name, personality, and appearance of your agent.' },
    { num: '03', title: 'Test it live', desc: 'Chat with your agent in a real trial session to verify quality before going live.' },
    { num: '04', title: 'Embed one script tag', desc: 'Get a single HTML snippet and paste it into your website. Done.' },
];

const PLANS = [
    {
        name: 'Starter',
        price: '$0',
        period: 'forever',
        badge: null,
        desc: 'Perfect for trying out your first agent.',
        features: ['1 AI agent', '500 messages / month', '10 pages indexed', 'Basic customization', 'Community support'],
        cta: 'Start Free',
        highlight: false,
    },
    {
        name: 'Pro',
        price: '$29',
        period: '/ month',
        badge: 'Most Popular',
        desc: 'For teams that need a reliable, branded support agent.',
        features: ['5 AI agents', '10,000 messages / month', 'Unlimited pages', 'Full customization suite', 'Voice & language support', 'Priority email support'],
        cta: 'Start 14-day trial',
        highlight: true,
    },
    {
        name: 'Enterprise',
        price: 'Custom',
        period: '',
        badge: null,
        desc: 'Dedicated infrastructure and SLAs for large teams.',
        features: ['Unlimited agents', 'Unlimited messages', 'Custom LLM fine-tuning', 'SSO & RBAC', 'Dedicated account manager', 'SLA guarantee'],
        cta: 'Contact Sales',
        highlight: false,
    },
];

const FAQS = [
    { q: 'Does the AI really learn from my website?', a: 'Yes. Our crawler indexes your pages and stores the content in a vector database. The AI uses retrieval-augmented generation (RAG) to answer questions based solely on your content.' },
    { q: 'Can I try it before paying?', a: 'Absolutely. You can build an agent, customize it fully, and chat with it for up to 8 messages — no credit card required.' },
    { q: 'How do I add it to my website?', a: 'After your trial you\'ll receive a single <script> tag. Paste it before </body> and your widget goes live immediately.' },
    { q: 'What languages are supported?', a: 'We support 8+ languages including English, Spanish, French, German, Arabic, Japanese, Chinese, and Portuguese.' },
    { q: 'Can I change the AI\'s personality?', a: 'Yes — choose from Friendly, Professional, Strict, or Creative tones. You can also adjust response verbosity and select a synthetic voice.' },
];

const LandingPage: React.FC<LandingPageProps> = ({ onSubmit }) => {
    const [url, setUrl] = useState('');
    const [description, setDescription] = useState('');
    const [urlError, setUrlError] = useState('');
    const [urlFocused, setUrlFocused] = useState(false);
    const [openFaq, setOpenFaq] = useState<number | null>(null);
    const heroRef = useRef<HTMLDivElement>(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const { valid } = parseUrl(url.trim());
        if (!url.trim()) { setUrlError('Please enter a URL.'); return; }
        if (!valid) { setUrlError('Please enter a valid URL (e.g. https://yoursite.com).'); return; }
        setUrlError('');
        onSubmit(url.trim(), description.trim());
    };

    const scrollToHero = () => heroRef.current?.scrollIntoView({ behavior: 'smooth' });

    return (
        <div className="landing-page">
            {/* Blob background */}
            <div className="landing-bg">
                <div className="landing-bg__blob landing-bg__blob--1" />
                <div className="landing-bg__blob landing-bg__blob--2" />
                <div className="landing-bg__blob landing-bg__blob--3" />
                <div className="landing-bg__grid" />
            </div>

            {/* ── Nav ─────────────────────────────────────────────────────────────── */}
            <header className="landing-nav">
                <div className="landing-nav__logo">
                    <div className="landing-nav__icon">
                        <span className="material-symbols-outlined">smart_toy</span>
                    </div>
                    <div>
                        <span className="landing-nav__brand">AgentFlow</span>
                        <span className="landing-nav__version">v2.0</span>
                    </div>
                </div>
                <nav className="landing-nav__links">
                    <a href="#how-it-works">How it works</a>
                    <a href="#pricing">Pricing</a>
                    <a href="#faq">FAQ</a>
                </nav>
                <div className="landing-nav__actions">
                    <button className="btn-ghost">Sign In</button>
                    <button className="btn-primary-sm" onClick={scrollToHero}>Get Started Free</button>
                </div>
            </header>

            {/* ── Hero ────────────────────────────────────────────────────────────── */}
            <section className="landing-main" id="hero" ref={heroRef}>
                <div className="landing-badge animate-fade-up">
                    <span className="ping-dot" />
                    <span>New: Multi-language voice agents</span>
                </div>

                <h1 className="landing-title animate-fade-up delay-100">
                    Build smarter AI agents<br />
                    <span className="landing-title__accent">in minutes.</span>
                </h1>

                <p className="landing-subtitle animate-fade-up delay-200">
                    The most intuitive platform to train, deploy, and manage custom AI agents
                    that understand your specific business needs.
                </p>

                {/* Bento grid */}
                <div className="bento-grid animate-fade-up delay-300">
                    {/* Stats sidebar */}
                    <div className="bento-card bento-card--stats">
                        <div className="bento-card__label">
                            <span className="material-symbols-outlined" style={{ color: '#10b981', fontSize: '1rem' }}>sensors</span>
                            <span>System Live</span>
                        </div>
                        {[
                            { label: 'Avg. Setup Time', value: '< 3 min' },
                            { label: 'Active Agents', value: '12,400+' },
                            { label: 'Uptime', value: '99.9%' },
                        ].map(s => (
                            <div key={s.label} className="stat-tile">
                                <div className="stat-tile__label">{s.label}</div>
                                <div className="stat-tile__value">{s.value}</div>
                            </div>
                        ))}
                        <div className="bento-tip">
                            <span className="material-symbols-outlined" style={{ fontSize: '0.9rem' }}>lightbulb</span>
                            <p><strong>Tip:</strong> Use a sitemap URL to train on multiple pages at once.</p>
                        </div>
                    </div>

                    {/* Main form card */}
                    <div className="bento-card bento-card--main glow-ring">
                        <form onSubmit={handleSubmit} className="main-form" noValidate>
                            <div className="form-field">
                                <div className="form-field__header">
                                    <label htmlFor="site-url">
                                        <span className="material-symbols-outlined">link</span>
                                        1. Source URL
                                    </label>
                                    <span className="badge-required">Required</span>
                                </div>
                                <div className={`url-input-wrap ${urlFocused ? 'url-input-wrap--focused' : ''} ${urlError ? 'url-input-wrap--error' : ''}`}>
                                    <span className="material-symbols-outlined url-input-wrap__icon">language</span>
                                    <input
                                        id="site-url"
                                        type="url"
                                        placeholder="https://your-website.com"
                                        value={url}
                                        onChange={e => { setUrl(e.target.value); if (urlError) setUrlError(''); }}
                                        onFocus={() => setUrlFocused(true)}
                                        onBlur={() => setUrlFocused(false)}
                                        autoComplete="url"
                                    />
                                </div>
                                {urlError && <p className="field-error"><span className="material-symbols-outlined" style={{ fontSize: '0.85rem' }}>error</span> {urlError}</p>}
                                {!urlError && <p className="field-hint">The agent will crawl this site to build its knowledge base.</p>}
                            </div>

                            <div className="form-field">
                                <div className="form-field__header">
                                    <label htmlFor="agent-goal">
                                        <span className="material-symbols-outlined">edit_note</span>
                                        2. Agent Goal
                                    </label>
                                    <span className="badge-optional">Optional</span>
                                </div>
                                <textarea
                                    id="agent-goal"
                                    rows={4}
                                    placeholder="e.g. Assist customers with product questions, troubleshooting, and pricing enquiries..."
                                    value={description}
                                    onChange={e => setDescription(e.target.value)}
                                />
                            </div>

                            <button type="submit" className="btn-launch">
                                <span className="material-symbols-outlined">bolt</span>
                                Build My AI Agent
                            </button>
                            <p className="form-footnote">No credit card required · Cancel anytime</p>
                        </form>
                    </div>

                    {/* Terminal card */}
                    <div className="bento-card bento-card--terminal">
                        <div className="terminal-header">
                            <span>Output Stream</span>
                            <span className="material-symbols-outlined" style={{ fontSize: '1.1rem' }}>terminal</span>
                        </div>
                        <div className="terminal-body">
                            <div className="terminal-line"><span className="t-ln">01</span><span>READY: waiting_for_input</span></div>
                            <div className="terminal-line"><span className="t-ln">02</span><span className="t-blue">CONNECTING...</span></div>
                            <div className="terminal-line"><span className="t-ln">03</span><span>IDLE: standby_mode</span></div>
                            <div className="terminal-line terminal-line--hint">Input a URL to begin real-time synthesis.</div>
                            <div className="terminal-cursor" />
                        </div>
                        <button className="btn-ghost-dashed">View Schema</button>
                    </div>
                </div>

                {/* Trust bar */}
                <div className="trust-bar animate-fade-up delay-500">
                    <p>Trusted by modern engineering teams</p>
                    <div className="trust-logos">
                        {['Acme Corp', 'NovaTech', 'StudioLab', 'Helios', 'Apex IO'].map(p => (
                            <div key={p} className="trust-logo-placeholder">{p}</div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Features ────────────────────────────────────────────────────────── */}
            <section className="section section--light" id="features">
                <div className="section__inner">
                    <div className="section__header">
                        <span className="section__eyebrow">Why AgentFlow</span>
                        <h2>Everything you need to deploy<br />an AI agent in minutes</h2>
                    </div>
                    <div className="features-grid">
                        {FEATURES.map(f => (
                            <div key={f.icon} className="feature-card">
                                <div className="feature-card__icon">
                                    <span className="material-symbols-outlined">{f.icon}</span>
                                </div>
                                <h3>{f.title}</h3>
                                <p>{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── How It Works ────────────────────────────────────────────────────── */}
            <section className="section" id="how-it-works">
                <div className="section__inner">
                    <div className="section__header">
                        <span className="section__eyebrow">The Process</span>
                        <h2>From URL to live agent<br />in four simple steps</h2>
                    </div>
                    <div className="steps-grid">
                        {STEPS.map((s, i) => (
                            <div key={s.num} className="step-card animate-fade-up" style={{ animationDelay: `${i * 0.12}s` }}>
                                <span className="step-card__num">{s.num}</span>
                                <h3>{s.title}</h3>
                                <p>{s.desc}</p>
                                {i < STEPS.length - 1 && <div className="step-card__arrow"><span className="material-symbols-outlined">arrow_forward</span></div>}
                            </div>
                        ))}
                    </div>
                    <div className="section__cta">
                        <button className="btn-launch" style={{ width: 'auto', padding: '1rem 2.5rem' }} onClick={scrollToHero}>
                            <span className="material-symbols-outlined">rocket_launch</span>
                            Try it now — it's free
                        </button>
                    </div>
                </div>
            </section>

            {/* ── Pricing ─────────────────────────────────────────────────────────── */}
            <section className="section section--light" id="pricing">
                <div className="section__inner">
                    <div className="section__header">
                        <span className="section__eyebrow">Pricing</span>
                        <h2>Simple, transparent pricing</h2>
                        <p className="section__subtitle">Start free. Scale when you're ready. No surprise fees.</p>
                    </div>
                    <div className="pricing-grid">
                        {PLANS.map(plan => (
                            <div key={plan.name} className={`pricing-card ${plan.highlight ? 'pricing-card--highlight' : ''}`}>
                                {plan.badge && <span className="pricing-card__badge">{plan.badge}</span>}
                                <div className="pricing-card__header">
                                    <h3>{plan.name}</h3>
                                    <div className="pricing-card__price">
                                        <span className="price-value">{plan.price}</span>
                                        {plan.period && <span className="price-period">{plan.period}</span>}
                                    </div>
                                    <p>{plan.desc}</p>
                                </div>
                                <ul className="pricing-card__features">
                                    {plan.features.map(f => (
                                        <li key={f}>
                                            <span className="material-symbols-outlined">check_circle</span>
                                            {f}
                                        </li>
                                    ))}
                                </ul>
                                <button
                                    className={`pricing-card__cta ${plan.highlight ? 'btn-launch' : 'btn-outline'}`}
                                    onClick={plan.name === 'Enterprise' ? undefined : scrollToHero}
                                    style={plan.highlight ? {} : {}}
                                >
                                    {plan.cta}
                                    {plan.name === 'Enterprise' && <span className="material-symbols-outlined">mail</span>}
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── FAQ ─────────────────────────────────────────────────────────────── */}
            <section className="section" id="faq">
                <div className="section__inner section__inner--narrow">
                    <div className="section__header">
                        <span className="section__eyebrow">FAQ</span>
                        <h2>Frequently asked questions</h2>
                    </div>
                    <div className="faq-list">
                        {FAQS.map((f, i) => (
                            <div key={i} className={`faq-item ${openFaq === i ? 'faq-item--open' : ''}`}>
                                <button className="faq-item__question" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                                    <span>{f.q}</span>
                                    <span className="material-symbols-outlined faq-item__arrow">
                                        {openFaq === i ? 'remove' : 'add'}
                                    </span>
                                </button>
                                {openFaq === i && (
                                    <p className="faq-item__answer animate-slide-down">{f.a}</p>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Final CTA ──────────────────────────────────────────────────────── */}
            <section className="section section--cta">
                <div className="cta-block">
                    <div className="cta-block__bg-glow" />
                    <h2>Your AI agent is<br /><span>one URL away.</span></h2>
                    <p>Join thousands of businesses delivering instant, intelligent answers to their visitors.</p>
                    <button className="btn-launch-white" onClick={scrollToHero}>
                        <span className="material-symbols-outlined">bolt</span>
                        Build My Agent — Free
                    </button>
                </div>
            </section>

            {/* ── Footer ─────────────────────────────────────────────────────────── */}
            <footer className="landing-footer">
                <div className="landing-footer__inner">
                    <div className="landing-footer__brand">
                        <div className="landing-nav__icon" style={{ width: 32, height: 32 }}>
                            <span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>smart_toy</span>
                        </div>
                        <span style={{ fontWeight: 800, fontSize: '0.9rem' }}>AgentFlow</span>
                    </div>
                    <div className="landing-footer__links">
                        <a href="#how-it-works">How it works</a>
                        <a href="#pricing">Pricing</a>
                        <a href="#faq">FAQ</a>
                        <a href="#">Privacy</a>
                        <a href="#">Terms</a>
                    </div>
                    <span className="landing-footer__copy">© 2026 AgentFlow Inc.</span>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
