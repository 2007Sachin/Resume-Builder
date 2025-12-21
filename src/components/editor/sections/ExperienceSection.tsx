import React from 'react';
import { useResumeStore } from '@/store/useResumeStore';
import { Plus, Trash2, GripVertical } from 'lucide-react';

export default function ExperienceSection() {
    const { resume, addExperience, removeExperience, updateExperience } = useResumeStore();

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-slate-800">Experience</h3>
                <button
                    onClick={addExperience}
                    className="text-sm font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1"
                >
                    <Plus size={16} /> Add Position
                </button>
            </div>

            <div className="space-y-4">
                {resume.experience.map((job, index) => (
                    <div key={job.id} className="group bg-white p-5 rounded-lg border border-slate-200 shadow-sm relative transition-all hover:shadow-md hover:border-blue-200">
                        <div className="absolute left-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 cursor-move text-slate-300">
                            <GripVertical size={16} />
                        </div>

                        <div className="pl-4 space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-xs font-medium text-slate-500 uppercase">Company</label>
                                    <input
                                        type="text"
                                        value={job.company}
                                        onChange={(e) => updateExperience(job.id, { company: e.target.value })}
                                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all"
                                        placeholder="e.g. Google"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-medium text-slate-500 uppercase">Role</label>
                                    <input
                                        type="text"
                                        value={job.role}
                                        onChange={(e) => updateExperience(job.id, { role: e.target.value })}
                                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all"
                                        placeholder="e.g. Senior Product Manager"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-xs font-medium text-slate-500 uppercase">Dates</label>
                                    <div className="flex items-center gap-2">
                                        <input
                                            type="text"
                                            value={job.startDate}
                                            onChange={(e) => updateExperience(job.id, { startDate: e.target.value })}
                                            className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400"
                                            placeholder="MM/YYYY"
                                        />
                                        <span className="text-slate-400">-</span>
                                        <input
                                            type="text"
                                            value={job.endDate}
                                            onChange={(e) => updateExperience(job.id, { endDate: e.target.value })}
                                            className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400"
                                            placeholder="Present"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-medium text-slate-500 uppercase">Location</label>
                                    <input
                                        type="text"
                                        value={job.location}
                                        onChange={(e) => updateExperience(job.id, { location: e.target.value })}
                                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400"
                                        placeholder="e.g. New York, NY"
                                    />
                                </div>
                            </div>

                            <div className="space-y-1 pt-2">
                                <label className="text-xs font-medium text-slate-500 uppercase flex justify-between">
                                    <span>Responsibilities</span>
                                    <span className="text-blue-600 cursor-pointer hover:underline">✨ Tailor with AI</span>
                                </label>
                                {/* 
                  NOTE: For now, we are treating bullets as a single block of text for simplicity 
                  in this Phase. Phase 5 will need more granular control or a splitter.
                  Using a simplified textarea for now.
                */}
                                <textarea
                                    value={job.bullets.join('\n')}
                                    onChange={(e) => updateExperience(job.id, { bullets: e.target.value.split('\n') })}
                                    rows={4}
                                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 resize-y"
                                    placeholder="- Led cross-functional team..."
                                />
                            </div>
                        </div>

                        <button
                            onClick={() => removeExperience(job.id)}
                            className="absolute top-4 right-4 text-slate-400 hover:text-red-500 transition-colors p-1"
                            title="Remove Position"
                        >
                            <Trash2 size={16} />
                        </button>
                    </div>
                ))}
                {resume.experience.length === 0 && (
                    <div className="text-center py-8 border-2 border-dashed border-slate-200 rounded-lg text-slate-400">
                        <p className="text-sm">No experience listed yet.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
