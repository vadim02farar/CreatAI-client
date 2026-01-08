import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useAppStore } from '../store';
import { generatePost } from '../api';
import { RefreshCw, ArrowRight, Copy, Check } from 'lucide-react';

const PostGeneration: React.FC = () => {
    const navigate = useNavigate();
    const { selectedIdea, channelDescription, channelSpecs } = useAppStore();
    const [postContent, setPostContent] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isCopied, setIsCopied] = useState(false);

    useEffect(() => {
        if (!selectedIdea) {
            navigate('/ideas');
            return;
        }
        // Auto-generate on first load if empty
        if (!postContent) {
            handleGenerate();
        }
    }, [selectedIdea, navigate]);

    const handleGenerate = async () => {
        setIsLoading(true);
        try {
            const specs = channelSpecs || "Стандартный пост для Telegram";
            const generated = await generatePost(selectedIdea, channelDescription, specs);
            setPostContent(generated);
        } catch (error) {
            console.error("Failed to generate post", error);
            setPostContent("Не удалось сгенерировать пост. Пожалуйста, попробуйте еще раз.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(postContent);
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
    };

    const handleContinue = () => {
        // Save post content to store if needed
        navigate('/image');
    };

    return (
        <div className="flex flex-col h-full space-y-4 animate-in fade-in duration-700">
            <div className="flex flex-col space-y-1">
                <h2 className="text-xl font-semibold text-stone-900">Редактор</h2>
                <p className="text-xs text-stone-500 truncate">Идея: {selectedIdea}</p>
            </div>

            <Card className="flex-1 flex flex-col p-0 overflow-hidden border-stone-200">
                <textarea
                    className="flex-1 w-full p-4 resize-none focus:outline-none text-stone-900 bg-white min-h-[400px] text-base leading-relaxed"
                    value={postContent}
                    onChange={(e) => setPostContent(e.target.value)}
                    placeholder="Создаем ваш пост..."
                    disabled={isLoading}
                />
                <div className="border-t border-stone-100 p-2 flex justify-between bg-stone-50">
                    <Button variant="ghost" size="sm" onClick={handleCopy} disabled={!postContent || isLoading}>
                        {isCopied ? <Check className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
                        {isCopied ? "Скопировано" : "Копировать"}
                    </Button>
                    <Button variant="ghost" size="sm" onClick={handleGenerate} disabled={isLoading}>
                        <RefreshCw className={`w-4 h-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
                        Переписать
                    </Button>
                </div>
            </Card>

            <Button className="w-full" size="lg" onClick={handleContinue} disabled={!postContent || isLoading}>
                Далее: Создать визуал <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
        </div>
    );
};

export default PostGeneration;
