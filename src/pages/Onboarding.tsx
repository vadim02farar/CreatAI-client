import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useAppStore } from '../store';
import { motion } from 'framer-motion';

const Onboarding: React.FC = () => {
    const navigate = useNavigate();
    const { setChannelDescription, setOnboardingComplete } = useAppStore();

    const [description, setDescription] = useState('');
    const [topic, setTopic] = useState('');

    const handleContinue = () => {
        if (!description || !topic) return;

        // Save to store
        setChannelDescription(`${topic}: ${description}`);
        setOnboardingComplete(true);

        // Navigate to next step
        navigate('/ideas');
    };

    return (
        <div className="flex flex-col h-full justify-center space-y-8 animate-in fade-in duration-700">
            <div className="text-center space-y-2">
                <motion.h2
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-2xl font-semibold tracking-tight text-stone-900"
                >
                    Настройте ваш канал
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className="text-stone-500"
                >
                    Расскажите о вашей аудитории для лучших результатов ИИ.
                </motion.p>
            </div>

            <Card className="space-y-6">
                <div className="space-y-4">
                    <Input
                        label="Тема канала"
                        placeholder="Напр. Дизайн, Новости ИИ..."
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                    />

                    <div className="space-y-1.5">
                        <label className="block text-sm font-medium text-stone-700">Подробное описание</label>
                        <textarea
                            className="w-full h-32 px-4 py-3 rounded-xl border border-stone-200 bg-stone-50 text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-stone-400 focus:border-transparent transition-all resize-none"
                            placeholder="Опишите ваш стиль контента, аудиторию и то, что делает ваш канал уникальным..."
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        />
                    </div>
                </div>

                <Button
                    className="w-full"
                    size="lg"
                    onClick={handleContinue}
                    disabled={!topic || !description}
                >
                    Начать создание
                </Button>
            </Card>
        </div>
    );
};

export default Onboarding;
