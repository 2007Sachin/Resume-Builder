'use client';

import React, { useState } from 'react';
import { useResumeStore } from '@/store/useResumeStore';
import { RefreshCw, Download, FileText } from 'lucide-react';

interface EditorLayoutProps {
    children: React.ReactNode;
}

export default function EditorLayout({ children }: EditorLayoutProps) {
    const { resume, pdfUrl, setLoading, setPdfUrl } = useResumeStore();
    const [isGenerating, setIsGenerating] = useState(false);

    // Temporary function to simulate calling the API
    // Phase 5 will implement the real API call
    const handleGeneratePdf = async () => {
        setIsGenerating(true);
        setLoading(true);

        try {
            const response = await fetch('http://localhost:8000/generate_pdf', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(resume),
            });

            if (!response.ok) {
                throw new Error('Failed to generate PDF');
            }

            const blob = await response.blob();
            const url = URL.createObjectURL(blob);
            setPdfUrl(url);
        } catch (error) {
            console.error('PDF Generation failed:', error);
            alert('Failed to generate PDF. Make sure the backend is running.');
        } finally {
            setIsGenerating(false);
            setLoading(false);
        }
    };

    return (
        <div className="h-screen w-full flex overflow-hidden bg-slate-100">
            {/* Left Panel: Navigation */}
            <aside className="w-64 bg-white border-r border-slate-200 flex flex-col">
                <div className="p-6 border-b border-slate-100">
                    <h1 className="text-xl font-bold flex items-center gap-2 text-slate-800">
                        <span className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white text-sm">JS</span>
                        JobSuit
                    </h1>
                </div>

                <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
                    {['Personal Info', 'Experience', 'Education', 'Skills', 'Projects'].map((item) => (
                        <button
                            key={item}
                            className="w-full text-left px-4 py-2.5 rounded-md text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors"
                        >
                            {item}
                        </button>
                    ))}
                </nav>

                <div className="p-4 border-t border-slate-100">
                    <div className="text-xs text-slate-400 font-medium px-2 pb-2">RESUME SCORE</div>
                    <div className="px-2 py-3 bg-slate-50 rounded-md border border-slate-100">
                        <div className="flex items-end gap-2">
                            <span className="text-2xl font-bold text-slate-900">--</span>
                            <span className="text-xs text-slate-500 mb-1">/ 100</span>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Center Panel: Editor Form */}
            <main className="flex-1 bg-slate-50 relative flex flex-col min-w-0">
                <header className="h-16 bg-white border-b border-slate-200 flex items-center px-8 justify-between shrink-0">
                    <h2 className="font-semibold text-slate-800">Edit Resume</h2>
                    <span className="text-xs text-slate-500">Last saved: Just now</span>
                </header>

                <div className="flex-1 overflow-y-auto p-8">
                    <div className="max-w-3xl mx-auto">
                        {children}
                    </div>
                </div>
            </main>

            {/* Right Panel: Preview */}
            <aside className="w-[45%] bg-slate-200 border-l border-slate-300 flex flex-col relative shrink-0">
                <header className="h-16 bg-white border-b border-slate-200 flex items-center px-6 justify-between shrink-0 z-10 shadow-sm">
                    <h2 className="font-semibold text-slate-800 flex items-center gap-2">
                        <FileText size={18} className="text-slate-500" />
                        PDF Preview
                    </h2>
                    <div className="flex items-center gap-2">
                        <button
                            onClick={handleGeneratePdf}
                            disabled={isGenerating}
                            className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-blue-700 bg-blue-50 border border-blue-200 rounded-md hover:bg-blue-100 transition-colors disabled:opacity-50"
                        >
                            <RefreshCw size={14} className={isGenerating ? "animate-spin" : ""} />
                            {isGenerating ? 'Rendering...' : 'Refresh'}
                        </button>
                        <button className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-white bg-slate-900 rounded-md hover:bg-slate-800 transition-colors">
                            <Download size={14} />
                            Export
                        </button>
                    </div>
                </header>

                <div className="flex-1 bg-slate-200/50 p-6 flex flex-col items-center justify-center overflow-hidden">
                    {pdfUrl ? (
                        <iframe
                            src={pdfUrl}
                            className="w-full h-full shadow-lg rounded-sm bg-white"
                            title="Resume Preview"
                        />
                    ) : (
                        <div className="text-center text-slate-400">
                            <FileText size={48} className="mx-auto mb-4 opacity-50" />
                            <p>Click Refresh to generate preview</p>
                        </div>
                    )}
                </div>
            </aside>
        </div>
    );
}
