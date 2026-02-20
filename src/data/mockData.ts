// ─── Static data & config for the AI Agent Builder ───────────────────────────

export const TONES = [
    { id: 'friendly', label: 'Friendly', icon: 'sentiment_satisfied', desc: 'Warm, approachable, conversational' },
    { id: 'professional', label: 'Professional', icon: 'business_center', desc: 'Formal, clear, authoritative' },
    { id: 'severe', label: 'Strict', icon: 'gavel', desc: 'Direct, concise, no-frills' },
    { id: 'creative', label: 'Creative', icon: 'auto_awesome', desc: 'Playful, engaging, imaginative' },
];

export const VOICES = [
    { id: 'marcus', label: 'Marcus', desc: 'Deep, resonant, authoritative', icon: 'record_voice_over' },
    { id: 'sofia', label: 'Sofia', desc: 'Clear, warm, professional', icon: 'record_voice_over' },
    { id: 'alex', label: 'Alex', desc: 'Neutral, crisp, modern', icon: 'record_voice_over' },
    { id: 'luna', label: 'Luna', desc: 'Soft, friendly, reassuring', icon: 'record_voice_over' },
];

export const LANGUAGES = [
    { code: 'en-US', label: 'English (US)', flag: '🇺🇸' },
    { code: 'es-LA', label: 'Spanish (LatAm)', flag: '🇲🇽' },
    { code: 'fr-EU', label: 'French', flag: '🇫🇷' },
    { code: 'de', label: 'German', flag: '🇩🇪' },
    { code: 'ar', label: 'Arabic', flag: '🇸🇦' },
    { code: 'ja', label: 'Japanese', flag: '🇯🇵' },
    { code: 'zh', label: 'Chinese (Simplified)', flag: '🇨🇳' },
    { code: 'pt-BR', label: 'Portuguese (BR)', flag: '🇧🇷' },
];

export const FONTS = [
    { id: 'inter', label: 'Inter', family: 'Inter, sans-serif' },
    { id: 'space', label: 'Space Grotesk', family: '"Space Grotesk", sans-serif' },
    { id: 'mono', label: 'JetBrains Mono', family: '"JetBrains Mono", monospace' },
    { id: 'serif', label: 'Playfair Display', family: '"Playfair Display", serif' },
];

export const BUBBLE_SHAPES = [
    { id: 'sharp', label: 'Sharp', radius: '6px' },
    { id: 'soft', label: 'Soft', radius: '16px' },
    { id: 'pill', label: 'Pill', radius: '999px' },
];

export const THEME_COLORS = [
    { id: 'indigo', label: 'Indigo', color: '#4f46e5' },
    { id: 'blue', label: 'Blue', color: '#1152d4' },
    { id: 'emerald', label: 'Emerald', color: '#10b981' },
    { id: 'rose', label: 'Rose', color: '#f43f5e' },
    { id: 'amber', label: 'Amber', color: '#f59e0b' },
    { id: 'violet', label: 'Violet', color: '#7c3aed' },
];

export const SCRAPING_LOG_ENTRIES = [
    { status: 'OK', url: '/api/v2/auth' },
    { status: 'OK', url: '/guide/getting-started' },
    { status: 'OK', url: '/docs/sdk/installation' },
    { status: 'OK', url: '/api/v2/endpoints' },
    { status: '404', url: '/legacy/v1-deprecated' },
    { status: 'OK', url: '/guide/faq' },
    { status: 'GET', url: '/reference/errors' },
    { status: 'OK', url: '/api/v2/streaming' },
    { status: 'OK', url: '/docs/authentication' },
    { status: 'OK', url: '/pricing/enterprise' },
];

export const INITIAL_CHAT_MESSAGES = [
    {
        id: 1,
        role: 'agent' as const,
        text: "Hello! I'm your AI agent. I've been trained on your documentation and I'm ready to help your visitors.",
        time: '10:24 AM',
    },
    {
        id: 2,
        role: 'user' as const,
        text: 'How do I generate an API key?',
        time: '10:25 AM',
    },
    {
        id: 3,
        role: 'agent' as const,
        text: "Go to **Dashboard → Settings → API Keys**, then click **Create New Key**. Choose a name for your key and assign the appropriate scopes. Keep it secret!",
        time: '10:25 AM',
    },
];

export const TRIAL_MESSAGES_LIMIT = 8;
