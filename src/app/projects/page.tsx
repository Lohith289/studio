
import { ProjectIdeasSection } from "./components/project-ideas-section";

export default function ProjectsPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold font-headline">Project Hub</h1>
                <p className="mt-2 text-muted-foreground">
                    Share and discover project ideas from the community.
                </p>
            </div>

            <ProjectIdeasSection />
        </div>
    )
}
