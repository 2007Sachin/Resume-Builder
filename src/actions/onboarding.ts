'use server';

import { createClient } from '@/utils/supabase/server';
import { redirect } from 'next/navigation';

export async function saveOnboardingData(formData: any) {
    const supabase = await createClient();

    const {
        data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
        throw new Error('User not authenticated');
    }

    // 1. Save to profiles table
    const { error: profileError, data: profileData } = await supabase
        .from('profiles')
        .upsert({
            user_id: user.id,
            personal_info: formData.personalInfo,
            raw_experience: formData.experience,
            raw_skills: formData.skills, // Assuming array or object
            is_onboarded: true,
            updated_at: new Date().toISOString(),
        })
        .select('id')
        .single();

    if (profileError) {
        console.error('Profile save error:', profileError);
        throw new Error('Failed to save profile');
    }

    // 2. Generate Base Resume (Stub Logic)
    // In a real flow, this might create the first entry in the 'resumes' table
    // mapping the profile data to a standard template.

    await supabase.from('resumes').insert({
        user_id: user.id,
        profile_id: profileData.id,
        title: 'Base Resume',
        tailored_content: {
            personalInfo: formData.personalInfo,
            experience: formData.experience, // Simplified mapping
            skills: formData.skills,
            // education, etc. would go here
        },
        ats_score: 50
    });

    // 3. Redirect
    redirect('/dashboard');
}
