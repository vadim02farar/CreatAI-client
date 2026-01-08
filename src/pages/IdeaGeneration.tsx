import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useAppStore } from '../store';
import { motion } from 'framer-motion';
import { generateIdeas } from '../api'; // We'll implement this next
import { Sparkles, RefreshCw, ArrowRight } from 'lucide-react';

const IdeaGeneration: React.FC = () => {
    const navigate = useNavigate();
    const { channelDescription, setSelectedIdea } = useAppStore();
    const [ideas, setIdeas] = useState<string[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [customIdea, setCustomIdea] = useState('');

    const handleGenerate = async () => {
        setIsLoading(true);
        try {
            const generatedIdeas = await generateIdeas(channelDescription);
            if (Array.isArray(generatedIdeas)) {
                setIdeas(generatedIdeas);
            } else {
                console.error("API returned non-array:", generatedIdeas);
                throw new Error("Invalid format");
            }
        } catch (error) {
            console.error("Failed to generate ideas", error);
            // Fallback/Mock for now if API fails (or not yet implemented fully)
            setIdeas([
                "Топ 5 инструментов ИИ, которые сэкономят вам часы на этой неделе",
                "Как минималистичный дизайн захватывает мобильные приложения в 2026 году",
                "Будущее создания контента: Совместная работа человека и ИИ"
            ]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSelect = (idea: string) => {
        setSelectedIdea(idea);
        navigate('/post'); // Navigate to post generation
    };

    return (
        <div className="flex flex-col h-full space-y-6 animate-in fade-in duration-700">
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-stone-900">Идеи для контента</h2>
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleGenerate}
                    disabled={isLoading}
                >
                    <RefreshCw className={`w-4 h-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
                    Обновить
                </Button>
            </div>

            {ideas.length === 0 && !isLoading && (
                <Card className="flex flex-col items-center justify-center py-12 text-center space-y-4">
                    <div className="bg-stone-100 p-4 rounded-full">
                        <Sparkles className="w-8 h-8 text-stone-600" />
                    </div>
                    <div>
                        <h3 className="font-medium text-stone-900">Пока нет идей</h3>
                        <p className="text-stone-500 text-sm mt-1">Нажмите кнопку, чтобы получить предложения от ИИ для вашего канала.</p>
                    </div>
                    <Button onClick={handleGenerate} isLoading={isLoading}>
                        Сгенерировать идеи
                    </Button>
                </Card>
            )}

            <div className="space-y-3">
                {ideas.map((idea, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <Card
                            className="cursor-pointer hover:border-stone-400 transition-colors group relative border-stone-200"
                            onClick={() => handleSelect(idea)}
                        >
                            <p className="text-stone-800 pr-8">{idea}</p>
                            <ArrowRight className="absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-300 group-hover:text-stone-600 transition-colors opacity-0 group-hover:opacity-100" />
                        </Card>
                    </motion.div>
                ))}
            </div>

            <div className="pt-4 border-t border-stone-100">
                <p className="text-xs font-medium text-stone-500 mb-2 uppercase tracking-wider">Или напишите свою</p>
                <div className="flex gap-2">
                    <input
                        className="flex-1 h-10 px-4 rounded-xl border border-stone-200 bg-stone-50 text-sm focus:outline-none focus:ring-2 focus:ring-stone-400"
                        placeholder="Напр. Мои мысли о новом обновлении React..."
                        value={customIdea}
                        onChange={(e) => setCustomIdea(e.target.value)}
                    />
                    <Button
                        variant="secondary"
                        disabled={!customIdea}
                        onClick={() => handleSelect(customIdea)}
                    >
                        Использовать
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default IdeaGeneration;
