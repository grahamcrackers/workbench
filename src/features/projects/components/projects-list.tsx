import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, FolderKanban } from "lucide-react";
import { useProjectStore } from "@/stores/use-project-store";
import { useNavigate } from "react-router-dom";
import { Header } from "@/components/layout/header";

export function ProjectsList() {
    const projects = useProjectStore((state) => state.projects);
    const setCurrentProject = useProjectStore((state) => state.setCurrentProject);
    const navigate = useNavigate();

    const handleProjectClick = (project: (typeof projects)[0]) => {
        setCurrentProject(project);
        navigate("/");
    };

    return (
        <div className="flex h-full flex-col">
            <Header title="Projects" />

            <div className="flex-1 overflow-y-auto p-6">
                <div className="mb-6 flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-gray-900">All Projects</h2>
                    <Button>
                        <Plus className="mr-2 h-4 w-4" />
                        New Project
                    </Button>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {projects.map((project) => (
                        <Card
                            key={project.id}
                            className="cursor-pointer transition-shadow hover:shadow-md"
                            onClick={() => handleProjectClick(project)}
                        >
                            <CardHeader>
                                <div className="flex items-start justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded bg-blue-600 font-bold text-white">
                                            {project.key}
                                        </div>
                                        <div>
                                            <CardTitle className="text-lg">{project.name}</CardTitle>
                                            <CardDescription className="text-sm">{project.key}</CardDescription>
                                        </div>
                                    </div>
                                    <FolderKanban className="h-5 w-5 text-gray-400" />
                                </div>
                            </CardHeader>
                            <CardContent>
                                <p className="line-clamp-2 text-sm text-gray-600">{project.description}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {projects.length === 0 && (
                    <div className="flex h-64 items-center justify-center">
                        <div className="text-center">
                            <FolderKanban className="mx-auto mb-4 h-12 w-12 text-gray-400" />
                            <h3 className="mb-2 text-lg font-medium text-gray-900">No projects yet</h3>
                            <p className="mb-4 text-sm text-gray-500">Get started by creating your first project</p>
                            <Button>
                                <Plus className="mr-2 h-4 w-4" />
                                Create Project
                            </Button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
