import type { ProjectRepository } from "./project-repository";

import { z } from "zod";
import { ProjectService } from "./project-service";
import { getOrLoad } from "../../cache/cache-aside";
import { CacheScope } from "../../cache/cache-scope";

import {
    getProjectMembership,
    getMembershipSnapshot
} from "../../cache/cache-authorization";

function restoreDates<T extends {
    createdAt: Date;
    updatedAt: Date;
}>(record: T): T {
    return {
        ...record,
        createdAt: new Date(record.createdAt),
        updatedAt: new Date(record.updatedAt)
    };
}

export class CachedProjectService extends ProjectService {

    constructor(
        repository: ProjectRepository,
        private readonly cache = {
            getOrLoad,
            getProjectMembership,
            getMembershipSnapshot
        }
    ) {
        super(repository);
    }


    override async list(
        ...args: Parameters<ProjectService["list"]>
    ) {
        const [userId] = args;

        const snapshot =
            await this.cache.getMembershipSnapshot(userId);

        const projects = await this.cache.getOrLoad(
            CacheScope.projectList,
            JSON.stringify([userId, snapshot]),
            () => super.list(...args)
        );

        return projects.map(restoreDates);
    }

    override async get(
        ...args: Parameters<ProjectService["get"]>
    ) {
        const [userId, inputId] = args;

        const projectId = z.uuid().parse(inputId);

        const role = await this.cache.getProjectMembership(
            projectId,
            userId
        );

        if (!role) {
            return super.get(...args);
        }

        const project = await this.cache.getOrLoad(
            CacheScope.project(projectId),
            JSON.stringify([userId, role]),
            () => super.get(...args)
        );

        return restoreDates(project);
    }
}

