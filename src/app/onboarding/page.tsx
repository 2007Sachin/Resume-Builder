import OnboardingWizard from '@/components/onboarding/OnboardingWizard';

export default function OnboardingPage() {
    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-center">
                <span className="font-bold text-xl flex items-center gap-2">
                    <span className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white text-sm">JS</span>
                    JobSuit
                </span>
            </header>
            <main className="flex-1">
                <OnboardingWizard />
            </main>
        </div>
    );
}
