export interface ResumeData {
    // Meta information for internal tracking
    id?: string;
    userId?: string;
    title: string; // e.g. "Product Manager Resume"
    lastUpdated: string; // ISO Date

    // The content that goes into the LaTeX template 
    personalInfo: {
        fullName: string;
        email: string;
        phone: string;
        location: string; // e.g. "New York, NY" 
        linkedinUrl?: string;
        portfolioUrl?: string;
    };

    summary: string; // Professional summary

    experience: Array<{
        id: string; // UUID for UI list handling 
        company: string;
        role: string;
        location: string;
        startDate: string; // "MM/YYYY" 
        endDate: string; // "MM/YYYY" or "Present" 
        isCurrent: boolean;
        bullets: string[]; // The core content tailored by AI 
    }>;

    education: Array<{
        id: string;
        school: string;
        degree: string; // e.g. "BS Computer Science" 
        location: string;
        startDate: string;
        endDate: string;
        gpa?: string;
    }>;

    skills: {
        languages: string[]; // e.g. ["Python", "TypeScript"] 
        technologies: string[]; // e.g. ["React", "AWS", "Docker"] 
        tools: string[]; // e.g. ["Jira", "Figma"] 
    };

    projects: Array<{
        id: string;
        name: string;
        description: string;
        technologies: string[];
        link?: string;
    }>;
}
