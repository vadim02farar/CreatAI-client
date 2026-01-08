import React from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Check } from 'lucide-react';

const Subscription: React.FC = () => {
    const handleSubscribe = () => {
        // Call API to create payment
        console.log("Initiating subscription...");
    };

    return (
        <div className="flex flex-col h-full space-y-6 animate-in fade-in duration-700">
            <div className="text-center space-y-2">
                <h2 className="text-2xl font-semibold text-stone-900">Разблокируйте Pro</h2>
                <p className="text-stone-500">Получите неограниченный доступ к продвинутым моделям ИИ.</p>
            </div>

            <Card className="border-stone-900 ring-1 ring-stone-900 shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-stone-900 text-white text-xs px-2 py-1 rounded-bl-lg">
                    Лучший выбор
                </div>
                <div className="space-y-4">
                    <div className="flex items-baseline justify-between">
                        <h3 className="font-semibold text-lg">Pro Месяц</h3>
                        <span className="text-2xl font-bold">990₽<span className="text-sm font-normal text-stone-500">/мес</span></span>
                    </div>

                    <ul className="space-y-3">
                        {[
                            "Безлимитная генерация идей",
                            "Продвинутые текстовые модели (GPT-4)",
                            "Премиум генерация изображений (Seedream)",
                            "Приоритетная поддержка"
                        ].map((feature, i) => (
                            <li key={i} className="flex items-center text-sm text-stone-700">
                                <Check className="w-4 h-4 mr-2 text-stone-900" />
                                {feature}
                            </li>
                        ))}
                    </ul>

                    <Button className="w-full" onClick={handleSubscribe}>
                        Подписаться сейчас
                    </Button>
                </div>
            </Card>

            <p className="text-xs text-center text-stone-400">
                Безопасная оплата через ЮKassa. Отмена в любое время.
            </p>
        </div>
    );
};

export default Subscription;
