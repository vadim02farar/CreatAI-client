import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const api = axios.create({
    baseURL: API_URL,
});

export const generateIdeas = async (channelContext: string): Promise<string[]> => {
    try {
        const response = await api.post('/generate-ideas', { context: channelContext });
        return response.data.ideas; // Expecting { ideas: ["Idea 1", "Idea 2", "Idea 3"] }
    } catch (error) {
        console.error("API Error generateIdeas:", error);
        throw error;
    }
};

export const generatePost = async (idea: string, channelContext: string, style: string): Promise<string> => {
    try {
        const response = await api.post('/generate-post', { idea, context: channelContext, style });
        return response.data.post;
    } catch (error) {
        console.error("API Error generatePost:", error);
        throw error;
    }
};

export const generateImage = async (prompt: string, model: string): Promise<string> => {
    try {
        const response = await api.post('/generate-image', { prompt, model });
        return response.data.imageUrl;
    } catch (error) {
        console.error("API Error generateImage:", error);
        throw error;
    }
};

export const enhancePrompt = async (originalPrompt: string): Promise<string> => {
    try {
        const response = await api.post('/enhance-prompt', { prompt: originalPrompt });
        return response.data.enhancedPrompt;
    } catch (error) {
        console.error("API Error enhancePrompt:", error);
        throw error;
    }
}
export const createImageTask = async (prompt: string, model: string): Promise<{ taskId: string, isMock: boolean }> => {
    const response = await api.post('/create-task', { prompt, model });
    return response.data;
};

export const getImageTaskStatus = async (taskId: string): Promise<{ state: number | string, progress: number, imageUrl?: string, failMsg?: string }> => {
    const response = await api.get(`/task-status/${taskId}`);
    return response.data;
};
export const translatePrompt = async (prompt: string): Promise<string> => {
    try {
        const response = await api.post('/translate-prompt', { prompt });
        return response.data.translatedPrompt;
    } catch (error) {
        console.error("API Error translatePrompt:", error);
        throw error;
    }
};
