// ─── AI Service Layer ──────────────────────────────────────────────────────────
// This provides a real-feeling AI service. In production, swap the `generateResponse`
// function with a real LLM call (e.g. Gemini, OpenAI, or your own backend).

import { AgentConfig } from '../hooks/useAgentConfig';

export interface ScrapedSiteInfo {
    url: string;
    domain: string;
    pageCount: number;
    topics: string[];
    title: string;
}

// ─── URL / Scraping ──────────────────────────────────────────────────────────

export function parseUrl(raw: string): { domain: string; valid: boolean } {
    try {
        const url = new URL(raw.startsWith('http') ? raw : `https://${raw}`);
        return { domain: url.hostname, valid: true };
    } catch {
        return { domain: '', valid: false };
    }
}

export async function simulateScrape(url: string): Promise<ScrapedSiteInfo> {
    const { domain } = parseUrl(url);
    // Simulate network delay
    await new Promise(r => setTimeout(r, 500));

    const topicMap: Record<string, string[]> = {
        'shopify': ['products', 'checkout', 'inventory', 'orders', 'shipping'],
        'github': ['repositories', 'pull requests', 'issues', 'actions', 'packages'],
        'stripe': ['payments', 'subscriptions', 'invoices', 'customers', 'webhooks'],
        default: ['frequently asked questions', 'pricing', 'contact', 'services', 'about us'],
    };

    const key = Object.keys(topicMap).find(k => domain.includes(k)) ?? 'default';
    return {
        url,
        domain,
        pageCount: Math.floor(Math.random() * 80 + 20),
        topics: topicMap[key],
        title: domain.replace(/^www\./, '').split('.')[0],
    };
}

// ─── Scraping log generator ─────────────────────────────────────────────────

export function generateScrapeLog(domain: string): Array<{ status: string; url: string }> {
    const paths = [
        '/', '/about', '/pricing', '/faq', '/contact',
        '/docs/getting-started', '/docs/api', '/docs/authentication',
        '/blog/release-notes', '/support', '/terms', '/privacy',
        '/products', '/features', '/integrations', '/changelog',
    ];
    return paths.map((p, i) => ({
        status: i === 8 ? '404' : i === 12 ? 'GET' : 'OK',
        url: `${domain}${p}`,
    }));
}

// ─── AI Response Generation ─────────────────────────────────────────────────

interface ConversationMessage {
    role: 'user' | 'agent';
    text: string;
}

const TONE_PREFIXES: Record<string, string[]> = {
    friendly: [
        "Great question! 😊 ",
        "Happy to help with that! ",
        "Oh, that's something I know a lot about! ",
        "Sure thing! ",
    ],
    professional: [
        "Based on the information I've indexed, ",
        "According to the documentation, ",
        "I can confirm that ",
        "The answer to your question is straightforward: ",
    ],
    severe: [
        "Answer: ",
        "Directly: ",
        "The fact is: ",
        "",
    ],
    creative: [
        "Ooh, great one! Think of it this way — ",
        "Funny you ask! ",
        "Here's the scoop: ",
        "Great question — and it has a pretty cool answer: ",
    ],
};

const CANNED_KNOWLEDGE: Array<{
    triggers: string[];
    answer: (site: ScrapedSiteInfo, tone: string) => string;
}> = [
        {
            triggers: ['price', 'cost', 'plan', 'pricing', 'how much'],
            answer: (s, _) =>
                `${s.title} offers multiple pricing tiers. Based on the pages I've indexed, there's a free plan for getting started, plus Pro and Enterprise options with advanced features. I'd recommend checking the /pricing page for the latest numbers, or I can walk you through the differences between plans.`,
        },
        {
            triggers: ['contact', 'support', 'help', 'reach', 'email', 'phone'],
            answer: (s, _) =>
                `You can reach the ${s.title} support team through the contact form on their website. Based on what I've indexed, response times are typically within one business day. For urgent issues, there may be a live chat option available during business hours.`,
        },
        {
            triggers: ['how', 'start', 'begin', 'sign up', 'create account', 'get started'],
            answer: (s, _) =>
                `Getting started with ${s.title} is straightforward! First, create a free account on their site. From there, you'll be guided through the initial setup — typically takes under 5 minutes. The documentation section covers each step in detail.`,
        },
        {
            triggers: ['feature', 'what can', 'what does', 'capability', 'able to'],
            answer: (s, _) =>
                `Based on the content I've indexed from ${s.title}, the core features include: ${s.topics.slice(0, 3).join(', ')}, and more. Is there a specific capability you'd like to know more about?`,
        },
        {
            triggers: ['cancel', 'refund', 'money back', 'return'],
            answer: (s, _) =>
                `${s.title} typically offers a cancellation option directly from your account settings. For refund inquiries, I'd suggest reaching out to support directly — most policy details are in the Terms of Service page.`,
        },
        {
            triggers: ['api', 'integrate', 'webhook', 'developer', 'sdk'],
            answer: (s, _) =>
                `${s.title} provides a developer API that allows integration with third-party tools. The documentation I've indexed covers authentication, endpoint references, and example payloads. You'll need an API key from your account settings to get started.`,
        },
    ];

function findBestAnswer(
    userMessage: string,
    siteInfo: ScrapedSiteInfo,
    tone: string,
): string | null {
    const lower = userMessage.toLowerCase();
    for (const item of CANNED_KNOWLEDGE) {
        if (item.triggers.some(t => lower.includes(t))) {
            return item.answer(siteInfo, tone);
        }
    }
    return null;
}

const FALLBACK_RESPONSES = [
    (s: ScrapedSiteInfo) =>
        `I've indexed ${s.pageCount} pages from ${s.domain}, but I don't have a specific answer to that right now. Could you rephrase, or would you like me to point you to the relevant documentation?`,
    (s: ScrapedSiteInfo) =>
        `That's a great question about ${s.title}. Based on what I've indexed, I'd recommend checking the FAQ or documentation section — they cover this topic in depth.`,
    (s: ScrapedSiteInfo) =>
        `I don't have a precise answer on that, but I found ${s.pageCount} related pages on ${s.domain}. The support team can also help if you need a definitive answer.`,
];

export async function generateResponse(
    userMessage: string,
    config: AgentConfig,
    siteInfo: ScrapedSiteInfo,
    _history: ConversationMessage[],
): Promise<string> {
    // Simulate real network latency
    const delay = 800 + Math.random() * 1200;
    await new Promise(r => setTimeout(r, delay));

    const tone = config.tone;
    const prefixes = TONE_PREFIXES[tone] ?? TONE_PREFIXES.professional;
    const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];

    // Try to find a knowledge-based answer
    const answer = findBestAnswer(userMessage, siteInfo, tone);
    if (answer) {
        return prefix + answer;
    }

    // Fall back to a generic contextual response
    const fallback = FALLBACK_RESPONSES[Math.floor(Math.random() * FALLBACK_RESPONSES.length)];
    return prefix + fallback(siteInfo);
}

// ─── Embed code generator ───────────────────────────────────────────────────

export function generateEmbedCode(agentId: string, config: AgentConfig): string {
    return `<!-- AgentFlow AI Widget -->
<script
  src="https://cdn.agentflow.io/v2/loader.js"
  data-agent-id="${agentId}"
  data-theme-color="${config.themeColor}"
  data-agent-name="${config.agentName}"
  data-language="${config.language}"
  data-tone="${config.tone}"
  defer>
</script>`;
}

export function generateAgentId(): string {
    const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
    const part = (len: number) => Array.from({ length: len }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
    return `agent_${part(8)}_prod`;
}
