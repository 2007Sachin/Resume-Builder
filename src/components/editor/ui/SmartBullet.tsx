'use client';

import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { rewriteBullet } from '@/actions/ai-tailor';

interface SmartBulletProps {
    value: string;
    onUpdate: (newValue: string) => void;
    keywords?: string[]; // Optional job description keywords to target
}

export default function SmartBullet({ value, onUpdate, keywords = [] }: SmartBulletProps) {
    const [isTailoring, setIsTailoring] = useState(false);

    const handleRewrite = async () => {
        if (!value.trim()) return;

        setIsTailoring(true);
        try {
            const rewritten = await rewriteBullet(value, keywords);
            onUpdate(rewritten);
        } catch (error) {
            console.error('Failed to rewrite:', error);
            // Optional: Add toast notification here
        } finally {
            setIsTailoring(false);
        }
    };

    return (
        <div className="relative group">
            <textarea
                value={value}
                onChange={(e) => onUpdate(e.target.value)}
                rows={3}
                className="w-full px-3 py-2 pr-10 text-sm border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 resize-none transition-shadow"
                placeholder="- Achievements and responsibilities..."
            />

            <button
                onClick={handleRewrite}
                disabled={isTailoring || !value.trim()}
                className={`absolute top-2 right-2 p-1.5 rounded-md transition-all 
          ${isTailoring
                        ? 'bg-blue-100 text-blue-600 cursor-wait'
                        : 'text-slate-400 hover:text-blue-600 hover:bg-blue-50 bg-white shadow-sm border border-slate-200'
                    }
        `}
                title="Rewrite with AI"
            >
                <Sparkles size={14} className={isTailoring ? "animate-spin" : ""} />
            </button>
        </div>
    );
}
