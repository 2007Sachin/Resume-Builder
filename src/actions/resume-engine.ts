'use server';

import { createClient } from '@/utils/supabase/server';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { ResumeData } from '@/types/resume';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export async function generateBaseResume(profileId: string) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) throw new Error('Unauthorized');

    // 1. Fetch Profile
    const { data: profile, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', profileId)
        .single();

    if (error || !profile) throw new Error('Profile not found');

    // 2. Simple Heuristic: Take top 3 most recent jobs
    // Assuming raw_experience is sorted or we sort it here
    const recentExperience = (profile.raw_experience || [])
        .slice(0, 3)
        .map((exp: any) => ({
            ...exp,
            bullets: exp.description ? exp.description.split('\n') : [] // Simple split
        }));

    const topSkills = {
        languages: (profile.raw_skills || []).slice(0, 5),
        technologies: (profile.raw_skills || []).slice(5, 10),
        tools: []
    };

    const resumeContent: ResumeData = {
        title: 'Base Resume',
        lastUpdated: new Date().toISOString(),
        personalInfo: profile.personal_info,
        summary: 'Experienced professional ready to deliver value.', // Placeholder
        experience: recentExperience,
        education: profile.raw_education || [],
        skills: topSkills,
        projects: []
    };

    // 3. Save
    const { data: newResume, error: saveError } = await supabase
        .from('resumes')
        .insert({
            user_id: user.id,
            profile_id: profileId,
            title: 'General Resume',
            tailored_content: resumeContent,
            ats_score: 50
        })
        .select('id')
        .single();

    if (saveError) throw new Error('Failed to create resume');

    return newResume.id;
}

export async function tailorResume(profileId: string, jobDescription: string) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) throw new Error('Unauthorized');

    // 1. Fetch Profile
    const { data: profile, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', profileId)
        .single();

    if (error || !profile) throw new Error('Profile not found');

    // 2. AI Tailoring
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash', generationConfig: { responseMimeType: "application/json" } });

    const prompt = `
    You are an expert Resume Strategist.
    
    Source Material (Master Profile): 
    ${JSON.stringify({
        experience: profile.raw_experience,
        skills: profile.raw_skills,
        education: profile.raw_education
    })}

    Target Job Description:
    ${jobDescription}

    Goal: Create a tailored resume JSON object that strictly matches the following schema.
    
    Schema:
    {
      "personalInfo": { "fullName": "String", "email": "String", ... },
      "summary": "String",
      "experience": [ { "company": "String", "role": "String", "startDate": "String", "endDate": "String", "bullets": ["String"] } ],
      "education": [...],
      "skills": { "languages": [], "technologies": [], "tools": [] }
    }

    Instructions:
    1. Select the 3 most relevant work experiences from the Source.
    2. For each selected job, rewrite the bullets to use keywords from the Target Job. Use active verbs.
    3. Select the top 8 skills that match the Target Job.
    4. Write a strong 2-sentence Professional Summary.
    5. Ensure the valid JSON output matches the requested structure exactly.
  `;

    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const tailoredJson = JSON.parse(response.text());

        // Merge with static personal info to be safe
        const finalContent: ResumeData = {
            ...tailoredJson,
            personalInfo: profile.personal_info, // Keep source of truth for contact info
            lastUpdated: new Date().toISOString(),
            title: 'Tailored Resume'
        };

        // 3. Save
        const { data: newResume, error: saveError } = await supabase
            .from('resumes')
            .insert({
                user_id: user.id,
                profile_id: profileId,
                job_description_text: jobDescription,
                title: 'Tailored for Job', // Could extract company name using AI too
                tailored_content: finalContent,
                ats_score: 85 // Mock score for now
            })
            .select('id')
            .single();

        if (saveError) throw new Error(saveError.message);

        return newResume.id;

    } catch (err) {
        console.error('AI Tailoring failed:', err);
        throw new Error('Failed to generate tailored resume');
    }
}
