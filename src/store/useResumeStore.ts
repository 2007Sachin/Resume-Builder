import { create } from 'zustand';
import { ResumeData } from '@/types/resume';

interface ResumeState {
    resume: ResumeData;
    isLoading: boolean;
    pdfUrl: string | null;

    // Actions
    setResume: (data: ResumeData) => void;
    setLoading: (loading: boolean) => void;
    setPdfUrl: (url: string | null) => void;

    updatePersonal: (data: Partial<ResumeData['personalInfo']>) => void;
    updateSummary: (summary: string) => void;

    // Experience Actions
    addExperience: () => void;
    removeExperience: (id: string) => void;
    updateExperience: (id: string, data: Partial<ResumeData['experience'][0]>) => void;
}

const initialResume: ResumeData = {
    title: 'Untitled Resume',
    lastUpdated: new Date().toISOString(),
    personalInfo: {
        fullName: '',
        email: '',
        phone: '',
        location: '',
    },
    summary: '',
    experience: [],
    education: [],
    skills: {
        languages: [],
        technologies: [],
        tools: [],
    },
    projects: [],
};

export const useResumeStore = create<ResumeState>((set) => ({
    resume: initialResume,
    isLoading: false,
    pdfUrl: null,

    setResume: (data) => set({ resume: data }),
    setLoading: (loading) => set({ isLoading: loading }),
    setPdfUrl: (url) => set({ pdfUrl: url }),

    updatePersonal: (data) =>
        set((state) => ({
            resume: {
                ...state.resume,
                personalInfo: { ...state.resume.personalInfo, ...data },
            },
        })),

    updateSummary: (summary) =>
        set((state) => ({
            resume: { ...state.resume, summary },
        })),

    addExperience: () =>
        set((state) => ({
            resume: {
                ...state.resume,
                experience: [
                    ...state.resume.experience,
                    {
                        id: crypto.randomUUID(),
                        company: '',
                        role: '',
                        location: '',
                        startDate: '',
                        endDate: '',
                        isCurrent: false,
                        bullets: [''],
                    },
                ],
            },
        })),

    removeExperience: (id) =>
        set((state) => ({
            resume: {
                ...state.resume,
                experience: state.resume.experience.filter((exp) => exp.id !== id),
            },
        })),

    updateExperience: (id, data) =>
        set((state) => ({
            resume: {
                ...state.resume,
                experience: state.resume.experience.map((exp) =>
                    exp.id === id ? { ...exp, ...data } : exp
                ),
            },
        })),
}));
