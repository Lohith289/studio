import { FeedbackSection } from "./components/feedback-section";

export default function FeedbackPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold font-headline">Website Feedback</h1>
                <p className="mt-2 text-muted-foreground">
                    Share your ideas to help improve our website experience.
                </p>
            </div>

            <FeedbackSection />
        </div>
    )
}
