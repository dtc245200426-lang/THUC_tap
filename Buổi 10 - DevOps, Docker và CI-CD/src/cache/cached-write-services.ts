import { z } from "zod";
import { invalidateCache } from "./cache-aside";
import { CacheScope } from "./cache-scope";

import { CachedProjectService } from "../modules/projects/cached-project-service";
import { MemberService } from "../modules/projects/member-service";
import { TaskCreateService } from "../modules/tasks/task-create-service";
import { TaskMutationService } from "../modules/tasks/task-mutation-service";
import { TaskDeleteService } from "../modules/tasks/task-delete-service";

async function invalidateProject(
    projectId: string
): Promise<void> {

    await Promise.all([
        invalidateCache(CacheScope.projectList),
        invalidateCache(CacheScope.project(projectId)),
        invalidateCache(CacheScope.tasks(projectId))
    ]);
}

export class CachedProjectWriteService
    extends CachedProjectService {

    override async create(
        ...args: Parameters<CachedProjectService["create"]>
    ) {
        const result = await super.create(...args);

        await invalidateCache(CacheScope.projectList);

        return result;
    }

    override async update(
        ...args: Parameters<CachedProjectService["update"]>
    ) {
        const result = await super.update(...args);

        await invalidateProject(z.uuid().parse(args[1]));

        return result;
    }

    override async remove(
        ...args: Parameters<CachedProjectService["remove"]>
    ) {
        const result = await super.remove(...args);

        await invalidateProject(z.uuid().parse(args[1]));

        return result;
    }
}

export class CachedMemberService extends MemberService {

    override async add(
        ...args: Parameters<MemberService["add"]>
    ) {
        const result = await super.add(...args);

        await invalidateProject(z.uuid().parse(args[1]));

        return result;
    }

    override async remove(
        ...args: Parameters<MemberService["remove"]>
    ) {
        const result = await super.remove(...args);

        await invalidateProject(z.uuid().parse(args[1]));

        return result;
    }
}

export class CachedTaskCreateService
    extends TaskCreateService {

    override async create(
        ...args: Parameters<TaskCreateService["create"]>
    ) {
        const result = await super.create(...args);

        await invalidateCache(
            CacheScope.tasks(z.uuid().parse(args[1]))
        );

        return result;
    }
}

export class CachedTaskMutationService
    extends TaskMutationService {

    override async update(
        ...args: Parameters<TaskMutationService["update"]>
    ) {
        const result = await super.update(...args);

        await invalidateCache(
            CacheScope.tasks(z.uuid().parse(args[1]))
        );

        return result;
    }

    override async changeStatus(
        ...args: Parameters<TaskMutationService["changeStatus"]>
    ) {
        const result = await super.changeStatus(...args);

        await invalidateCache(
            CacheScope.tasks(z.uuid().parse(args[1]))
        );

        return result;
    }

    override async assign(
        ...args: Parameters<TaskMutationService["assign"]>
    ) {
        const result = await super.assign(...args);

        await invalidateCache(
            CacheScope.tasks(z.uuid().parse(args[1]))
        );

        return result;
    }
}

export class CachedTaskDeleteService
    extends TaskDeleteService {

    override async remove(
        ...args: Parameters<TaskDeleteService["remove"]>
    ) {
        const result = await super.remove(...args);

        await invalidateCache(
            CacheScope.tasks(z.uuid().parse(args[1]))
        );

        return result;
    }
}

