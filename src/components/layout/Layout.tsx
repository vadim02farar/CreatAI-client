import React from 'react';
import { Outlet } from 'react-router-dom';

export const Layout: React.FC = () => {
    return (
        <div className="min-h-screen bg-stone-50 flex flex-col items-center">
            <div className="w-full max-w-md min-h-screen bg-white shadow-xl overflow-hidden flex flex-col relative">
                <header className="h-14 border-b border-stone-100 flex items-center justify-center bg-white/80 backdrop-blur-md sticky top-0 z-10">
                    <h1 className="font-semibold text-lg tracking-tight">CreatAI</h1>
                </header>
                <main className="flex-1 p-4 overflow-y-auto">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};
