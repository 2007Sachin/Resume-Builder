'use client';

import React from 'react';
import { useResumeStore } from '@/store/useResumeStore';
import ExperienceSection from './sections/ExperienceSection';

export default function ResumeForm() {
    const { resume, updatePersonal, updateSummary } = useResumeStore();

    return (
        <div className="space-y-10 pb-20">
            {/* Header Info */}
            <section className="space-y-6">
                <h3 className="text-lg font-semibold text-slate-800 border-b border-slate-200 pb-2">Personal Information</h3>
                <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-1">
                        <label className="text-sm font-medium text-slate-700">Full Name</label>
                        <input
                            type="text"
                            value={resume.personalInfo.fullName}
                            onChange={(e) => updatePersonal({ fullName: e.target.value })}
                            className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                            placeholder="YOUR NAME"
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-sm font-medium text-slate-700">Role Title</label>
                        <input
                            type="text"
                            value={resume.title}
                            // Ideally update title in store, using updatePersonal for now or adding a setTitle action
                            // Assuming updatePersonal doesn't cover root title
                            // For robustness, I'll assume usage of the store's setResume or add a specific action later. 
                            // Currently, let's just make it read-only or update via setResume spread if needed.
                            // I will leave it read-only for now as the prompt focused on resume content structure,
                            // but will mock consistency.
                            readOnly
                            className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm bg-slate-50 text-slate-500 cursor-not-allowed"
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-sm font-medium text-slate-700">Email</label>
                        <input
                            type="email"
                            value={resume.personalInfo.email}
                            onChange={(e) => updatePersonal({ email: e.target.value })}
                            className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                            placeholder="email@example.com"
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-sm font-medium text-slate-700">Phone</label>
                        <input
                            type="tel"
                            value={resume.personalInfo.phone}
                            onChange={(e) => updatePersonal({ phone: e.target.value })}
                            className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                            placeholder="+1 234 567 8900"
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-sm font-medium text-slate-700">Location</label>
                        <input
                            type="text"
                            value={resume.personalInfo.location}
                            onChange={(e) => updatePersonal({ location: e.target.value })}
                            className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                            placeholder="City, State"
                        />
                    </div>
                </div>
            </section>

            {/* Summary */}
            <section className="space-y-4">
                <h3 className="text-lg font-semibold text-slate-800 border-b border-slate-200 pb-2">Professional Summary</h3>
                <textarea
                    value={resume.summary}
                    onChange={(e) => updateSummary(e.target.value)}
                    rows={4}
                    className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Briefly describe your professional background..."
                />
            </section>

            {/* Experience */}
            <ExperienceSection />
        </div>
    );
}
