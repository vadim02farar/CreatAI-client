import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useAppStore } from '../store';
import { createImageTask, getImageTaskStatus, translatePrompt } from '../api';
import { Download, Share, Wand2, RotateCw, Loader2 } from 'lucide-react';

const ImageGeneration: React.FC = () => {
    const navigate = useNavigate();
    const { selectedIdea } = useAppStore();

    // State
    const [userDescription, setUserDescription] = useState(selectedIdea || '');
    const [technicalPrompt, setTechnicalPrompt] = useState('');
    const [selectedModel, setSelectedModel] = useState('seedream 4.5');
    const [generatedImageUrl, setGeneratedImageUrl] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isTranslating, setIsTranslating] = useState(false);

    const [error, setError] = useState<string | null>(null);
    const [progress, setProgress] = useState(0);

    // Track if user description has changed to show "Apply" button
    const [hasUnappliedChanges, setHasUnappliedChanges] = useState(false);

    // Initial translation on load if idea exists and technical prompt is empty
    React.useEffect(() => {
        if (userDescription && !technicalPrompt) {
            handleTranslate();
        }
    }, []);

    const handleTranslate = async () => {
        if (!userDescription) return;
        setIsTranslating(true);
        setError(null);
        try {
            const translated = await translatePrompt(userDescription);
            setTechnicalPrompt(translated);
            setHasUnappliedChanges(false);
        } catch (error) {
            console.error("Failed to translate prompt", error);
            setError("Ошибка перевода. Попробуйте еще раз.");
        } finally {
            setIsTranslating(false);
        }
    };

    const handleDescriptionChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setUserDescription(e.target.value);
        setHasUnappliedChanges(true);
    };

    const handleGenerate = async () => {
        if (!technicalPrompt) return;
        setIsLoading(true);
        setError(null);
        setProgress(0);
        setGeneratedImageUrl('');

        try {
            const { taskId } = await createImageTask(technicalPrompt, selectedModel);

            // Start Polling
            let attempts = 0;
            const maxAttempts = 90; // 3 minutes max (2s interval)

            const poll = setInterval(async () => {
                try {
                    const status = await getImageTaskStatus(taskId);
                    setProgress(status.progress);

                    const isSuccess = status.state === 2 || status.state === 'SUCCESS' || status.state === 'success';
                    const isFailed = status.state === 3 || status.state === 'FAILED' || status.state === 'failed';

                    if (isSuccess) {
                        clearInterval(poll);
                        if (status.imageUrl) {
                            setGeneratedImageUrl(status.imageUrl);
                            setProgress(100);
                        } else {
                            setError(status.failMsg || "Изображение готово, но ссылка не найдена.");
                        }
                        setIsLoading(false);
                    } else if (isFailed) {
                        clearInterval(poll);
                        setError(`Ошибка: ${status.failMsg || 'Не удалось сгенерировать'}`);
                        setIsLoading(false);
                    }

                    attempts++;
                    if (attempts >= maxAttempts) {
                        clearInterval(poll);
                        setError("Превышено время ожидания (3 минуты).");
                        setIsLoading(false);
                    }
                } catch (err) {
                    console.error("Polling error", err);
                    // Don't stop on first error, just log it. Only stop on explicit fail or timeout.
                }
            }, 2000);

        } catch (error: any) {
            console.error("Failed to start generation", error);
            setError("Не удалось начать генерацию. Попробуйте другую модель.");
            setIsLoading(false);
        }
    };

    const handleStartOver = () => {
        navigate('/ideas');
    };

    return (
        <div className="flex flex-col h-full space-y-4 animate-in fade-in duration-700">
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-stone-900">Визуал</h2>
                <Button variant="ghost" size="sm" onClick={handleStartOver}>
                    <RotateCw className="w-4 h-4 mr-2" /> Сначала
                </Button>
            </div>

            <Card className="p-4 space-y-4">
                {/* User Description Section */}
                <div className="space-y-2">
                    <div className="flex justify-between items-center">
                        <label className="block text-sm font-medium text-stone-700">Описание идеи (Русский)</label>
                        {hasUnappliedChanges && (
                            <Button
                                variant="primary"
                                size="sm"
                                onClick={handleTranslate}
                                disabled={isTranslating}
                                className="h-7 text-xs bg-stone-800 hover:bg-stone-700 animate-in fade-in zoom-in duration-300"
                            >
                                {isTranslating ? <Loader2 className="w-3 h-3 animate-spin mr-1" /> : <Wand2 className="w-3 h-3 mr-1" />}
                                Применить изменения
                            </Button>
                        )}
                    </div>
                    <textarea
                        className="w-full h-24 px-3 py-2 rounded-xl border border-stone-200 bg-stone-50 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-stone-400 resize-none transition-all"
                        value={userDescription}
                        onChange={handleDescriptionChange}
                        placeholder="Опишите, что должно быть на изображении..."
                    />
                </div>

                {/* Technical Prompt Section */}
                <div>
                    <label className="block text-sm font-medium text-stone-500 mb-1.5 flex items-center">
                        Технический промпт (English)
                        <span className="ml-2 text-xs text-stone-400 font-normal">Используется для генерации</span>
                    </label>
                    <div className="relative">
                        <textarea
                            className="w-full h-24 px-3 py-2 rounded-xl border border-stone-200 bg-stone-50/50 text-stone-600 text-xs focus:outline-none focus:ring-1 focus:ring-stone-300 resize-none font-mono"
                            value={technicalPrompt}
                            onChange={(e) => setTechnicalPrompt(e.target.value)}
                            placeholder="Translation will appear here..."
                            disabled={isTranslating}
                        />
                        {isTranslating && (
                            <div className="absolute inset-0 flex items-center justify-center bg-white/50 backdrop-blur-[1px] rounded-xl">
                                <Loader2 className="w-6 h-6 text-stone-400 animate-spin" />
                            </div>
                        )}
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1.5">Модель</label>
                    <select
                        className="w-full h-10 px-3 rounded-xl border border-stone-200 bg-stone-50 text-stone-900 focus:outline-none focus:ring-2 focus:ring-stone-400"
                        value={selectedModel}
                        onChange={(e) => setSelectedModel(e.target.value)}
                    >
                        <option value="seedream 4.5">Seedream 4.5 (Photorealistic)</option>
                        <option value="google imagen">Google Imagen 4 (Fast)</option>
                        <option value="gpt image">GPT Image 1.5 (High Quality)</option>
                        <option value="z-image">Z-Image (Creative)</option>
                    </select>
                </div>

                {error && (
                    <div className="p-3 bg-red-50 text-red-600 text-xs rounded-xl animate-in fade-in duration-300">
                        {error}
                    </div>
                )}

                <Button className="w-full" onClick={handleGenerate} disabled={isLoading || !technicalPrompt}>
                    {isLoading ? (
                        <>
                            {/* @ts-ignore */}
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            {progress > 0 ? `Генерируем (${progress}%)` : 'Загрузка...'}
                        </>
                    ) : 'Создать изображение'}
                </Button>

                {isLoading && (
                    <div className="w-full h-1.5 bg-stone-100 rounded-full overflow-hidden mt-2">
                        <div
                            className="h-full bg-stone-800 transition-all duration-500 ease-out"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                )}
            </Card>

            {generatedImageUrl && (
                <Card className="overflow-hidden p-0 relative group animate-in slide-in-from-bottom-4 duration-700">
                    <img src={generatedImageUrl} alt="Generated result" className="w-full h-auto object-cover aspect-square" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                        <Button size="sm" variant="secondary">
                            <Download className="w-4 h-4 mr-2" /> Сохранить
                        </Button>
                        <Button size="sm" variant="secondary">
                            <Share className="w-4 h-4 mr-2" /> Поделиться
                        </Button>
                    </div>
                </Card>
            )}
        </div>
    );
};

export default ImageGeneration;
