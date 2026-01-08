import { create } from 'zustand';

interface AppState {
    hasCompletedOnboarding: boolean;
    channelDescription: string;
    channelSpecs: string;
    selectedIdea: string;
    setChannelDescription: (desc: string) => void;
    setOnboardingComplete: (status: boolean) => void;
    setSelectedIdea: (idea: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
    hasCompletedOnboarding: false,
    channelDescription: '',
    channelSpecs: '',
    selectedIdea: '',
    setChannelDescription: (desc) => set({ channelDescription: desc }),
    setOnboardingComplete: (status) => set({ hasCompletedOnboarding: status }),
    setSelectedIdea: (idea) => set({ selectedIdea: idea }),
}));
