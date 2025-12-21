'use client';

import React, { useState } from 'react';
import { ChevronRight, ChevronLeft, Plus, X, Award, Briefcase, User } from 'lucide-react';
import { saveOnboardingData } from '@/actions/onboarding';

// Types
interface OnboardingState {
    personalInfo: {
        fullName: string;
        email: string;
        linkedin: string;
        website: string;
    };
    experience: Array<{
        id: string;
        company: string;
        role: string;
        startDate: string;
        endDate: string;
        description: string;
    }>;
    skills: string[];
}

export default function OnboardingWizard() {
    const [step, setStep] = useState(1);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [data, setData] = useState<OnboardingState>({
        personalInfo: { fullName: '', email: '', linkedin: '', website: '' },
        experience: [],
        skills: []
    });

    const [currentJob, setCurrentJob] = useState({
        company: '', role: '', startDate: '', endDate: '', description: ''
    });

    const [skillInput, setSkillInput] = useState('');

    // Handlers
    const handleNext = () => setStep((prev) => Math.min(prev + 1, 3));
    const handleBack = () => setStep((prev) => Math.max(prev - 1, 1));

    const addJob = () => {
        if (!currentJob.company || !currentJob.role) return;
        setData(prev => ({
            ...prev,
            experience: [...prev.experience, { ...currentJob, id: crypto.randomUUID() }]
        }));
        setCurrentJob({ company: '', role: '', startDate: '', endDate: '', description: '' });
    };

    const removeJob = (id: string) => {
        setData(prev => ({
            ...prev,
            experience: prev.experience.filter(job => job.id !== id)
        }));
    };

    const addSkill = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && skillInput.trim()) {
            e.preventDefault();
            if (!data.skills.includes(skillInput.trim())) {
                setData(prev => ({ ...prev, skills: [...prev.skills, skillInput.trim()] }));
            }
            setSkillInput('');
        }
    };

    const removeSkill = (skill: string) => {
        setData(prev => ({ ...prev, skills: prev.skills.filter(s => s !== skill) }));
    };

    const handleSubmit = async () => {
        setIsSubmitting(true);
        try {
            await saveOnboardingData(data);
        } catch (error) {
            console.error(error);
            setIsSubmitting(false);
        }
    };

    // Render Helpers
    const renderStepIndicator = () => (
        <div className="flex items-center justify-center mb-10">
            {[
                { id: 1, label: 'Identity', icon: User },
                { id: 2, label: 'History', icon: Briefcase },
                { id: 3, label: 'Skills', icon: Award },
            ].map((s, idx) => (
                <React.Fragment key={s.id}>
                    <div className="flex flex-col items-center">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${step >= s.id
                                ? 'bg-blue-600 border-blue-600 text-white'
                                : 'bg-white border-slate-200 text-slate-400'
                            }`}>
                            <s.icon size={18} />
                        </div>
                        <span className={`text-xs mt-2 font-medium ${step >= s.id ? 'text-blue-600' : 'text-slate-400'}`}>
                            {s.label}
                        </span>
                    </div>
                    {idx < 2 && (
                        <div className={`w-24 h-0.5 mx-4 ${step > s.id ? 'bg-blue-600' : 'bg-slate-200'}`} />
                    )}
                </React.Fragment>
            ))}
        </div>
    );

    return (
        <div className="max-w-3xl mx-auto py-12 px-6">
            <div className="text-center mb-12">
                <h1 className="text-3xl font-bold text-slate-900">Welcome to JobSuit</h1>
                <p className="text-slate-500 mt-2">Let's build your Master Profile. This allows you to generate unlimited tailored resumes.</p>
            </div>

            {renderStepIndicator()}

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 min-h-[400px]">

                {/* Step 1: Identity */}
                {step === 1 && (
                    <div className="space-y-6">
                        <h2 className="text-xl font-semibold text-slate-800">Who are you?</h2>
                        <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700">Full Name</label>
                                <input
                                    value={data.personalInfo.fullName}
                                    onChange={e => setData(prev => ({ ...prev, personalInfo: { ...prev.personalInfo, fullName: e.target.value } }))}
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                    placeholder="John Doe"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700">Email</label>
                                <input
                                    value={data.personalInfo.email}
                                    onChange={e => setData(prev => ({ ...prev, personalInfo: { ...prev.personalInfo, email: e.target.value } }))}
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                    placeholder="john@example.com"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700">LinkedIn URL</label>
                                <input
                                    value={data.personalInfo.linkedin}
                                    onChange={e => setData(prev => ({ ...prev, personalInfo: { ...prev.personalInfo, linkedin: e.target.value } }))}
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                    placeholder="linkedin.com/in/john"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700">Portfolio / Website</label>
                                <input
                                    value={data.personalInfo.website}
                                    onChange={e => setData(prev => ({ ...prev, personalInfo: { ...prev.personalInfo, website: e.target.value } }))}
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                    placeholder="john.design"
                                />
                            </div>
                        </div>
                    </div>
                )}

                {/* Step 2: History */}
                {step === 2 && (
                    <div className="space-y-8">
                        <div className="flex justify-between items-center">
                            <h2 className="text-xl font-semibold text-slate-800">Experience History</h2>
                            <span className="text-sm text-slate-500">Add all relevant roles</span>
                        </div>

                        {/* List */}
                        <div className="space-y-3">
                            {data.experience.map(job => (
                                <div key={job.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-100">
                                    <div>
                                        <div className="font-semibold text-slate-800">{job.role}</div>
                                        <div className="text-sm text-slate-500">{job.company} • {job.startDate} - {job.endDate}</div>
                                    </div>
                                    <button onClick={() => removeJob(job.id)} className="text-slate-400 hover:text-red-500">
                                        <X size={18} />
                                    </button>
                                </div>
                            ))}
                        </div>

                        {/* Add Form */}
                        <div className="p-5 bg-blue-50 rounded-xl border border-blue-100 space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <input
                                    placeholder="Company"
                                    className="px-3 py-2 border rounded-md"
                                    value={currentJob.company}
                                    onChange={e => setCurrentJob(prev => ({ ...prev, company: e.target.value }))}
                                />
                                <input
                                    placeholder="Role"
                                    className="px-3 py-2 border rounded-md"
                                    value={currentJob.role}
                                    onChange={e => setCurrentJob(prev => ({ ...prev, role: e.target.value }))}
                                />
                                <input
                                    placeholder="Start Date"
                                    className="px-3 py-2 border rounded-md"
                                    value={currentJob.startDate}
                                    onChange={e => setCurrentJob(prev => ({ ...prev, startDate: e.target.value }))}
                                />
                                <input
                                    placeholder="End Date"
                                    className="px-3 py-2 border rounded-md"
                                    value={currentJob.endDate}
                                    onChange={e => setCurrentJob(prev => ({ ...prev, endDate: e.target.value }))}
                                />
                            </div>
                            <textarea
                                placeholder="Description / Bullets"
                                className="w-full px-3 py-2 border rounded-md"
                                rows={3}
                                value={currentJob.description}
                                onChange={e => setCurrentJob(prev => ({ ...prev, description: e.target.value }))}
                            />
                            <button
                                onClick={addJob}
                                className="w-full py-2 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                            >
                                <Plus size={16} /> Add Position
                            </button>
                        </div>
                    </div>
                )}

                {/* Step 3: Skills */}
                {step === 3 && (
                    <div className="space-y-6">
                        <h2 className="text-xl font-semibold text-slate-800">Core Skills</h2>
                        <p className="text-sm text-slate-500">Type a skill and press Enter</p>

                        <input
                            value={skillInput}
                            onChange={e => setSkillInput(e.target.value)}
                            onKeyDown={addSkill}
                            className="w-full px-4 py-3 border border-slate-300 rounded-lg text-lg focus:ring-2 focus:ring-blue-500 outline-none"
                            placeholder="e.g. React, Python, Project Management..."
                            autoFocus
                        />

                        <div className="flex flex-wrap gap-2">
                            {data.skills.map(skill => (
                                <span key={skill} className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm font-medium flex items-center gap-2">
                                    {skill}
                                    <button onClick={() => removeSkill(skill)} className="hover:text-red-500"><X size={14} /></button>
                                </span>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Footer Navigation */}
            <div className="flex justify-between mt-8">
                <button
                    onClick={handleBack}
                    disabled={step === 1 || isSubmitting}
                    className="px-6 py-2 text-slate-600 font-medium hover:bg-slate-100 rounded-lg disabled:opacity-50"
                >
                    Back
                </button>

                {step < 3 ? (
                    <button
                        onClick={handleNext}
                        className="px-6 py-2 bg-slate-900 text-white font-medium rounded-lg hover:bg-slate-800 flex items-center gap-2"
                    >
                        Next <ChevronRight size={18} />
                    </button>
                ) : (
                    <button
                        onClick={handleSubmit}
                        disabled={isSubmitting}
                        className="px-8 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 flex items-center gap-2 disabled:opacity-70"
                    >
                        {isSubmitting ? 'Generating...' : 'Complete & Generate'} <Award size={18} />
                    </button>
                )}
            </div>
        </div>
    );
}
