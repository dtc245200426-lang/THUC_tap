export const CacheScope = {
    projectList: "project-list",

    project: (projectId: string) =>
        `project:${projectId.toLowerCase()}`,

    tasks: (projectId: string) =>
        `tasks:${projectId.toLowerCase()}`
};
