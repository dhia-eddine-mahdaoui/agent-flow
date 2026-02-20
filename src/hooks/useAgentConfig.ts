import { useState, useCallback } from 'react';
import { ScrapedSiteInfo, generateAgentId } from '../services/aiService';

// ─── Types ───────────────────────────────────────────────────────────────────
export interface AgentConfig {
    agentName: string;
    tone: string;
    voice: string;
    language: string;
    font: string;
    bubbleShape: string;
    bubbleSize: number;
    themeColor: string;
    avatarUrl: string;
    responseDetail: number;
    // ─── Submitted data ───
    sourceUrl: string;
    siteDescription: string;
    // ─── Generated ───
    siteInfo: ScrapedSiteInfo | null;
    agentId: string;
}

export type AppStage = 'landing' | 'configuring' | 'chat';

// ─── Hook ────────────────────────────────────────────────────────────────────
export function useAgentConfig() {
    const [config, setConfig] = useState<AgentConfig>({
        agentName: 'Nexus Assistant',
        tone: 'professional',
        voice: 'marcus',
        language: 'en-US',
        font: 'inter',
        bubbleShape: 'soft',
        bubbleSize: 50,
        themeColor: '#4f46e5',
        avatarUrl: '',
        responseDetail: 50,
        sourceUrl: '',
        siteDescription: '',
        siteInfo: null,
        agentId: generateAgentId(),
    });

    const update = useCallback(<K extends keyof AgentConfig>(key: K, value: AgentConfig[K]) => {
        setConfig(prev => ({ ...prev, [key]: value }));
    }, []);

    const setMany = useCallback((partial: Partial<AgentConfig>) => {
        setConfig(prev => ({ ...prev, ...partial }));
    }, []);

    return { config, update, setMany };
}
