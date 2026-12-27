import { PostgresTaskDeleteRepository } from "./task-delete-repository";
import { CachedTaskDeleteService } from "../../cache/cached-write-services";
import { TaskDeleteController } from "./task-delete-controller";

import { PostgresActivityRepository } from "../activities/activity-repository";
import { ActivityService } from "../activities/activity-service";
import { ActivityController } from "../activities/activity-controller";

import { Router } from "express";

import { PostgresTaskCreateRepository } from "./task-create-repository";
import { CachedTaskCreateService } from "../../cache/cached-write-services";

import { PostgresTaskQueryRepository } from "./task-query-repository";
import { CachedTaskQueryService } from "./cached-task-query-service";

import { TaskController } from "./task-controller";

import { PostgresTaskMutationRepository } from "./task-mutation-repository";
import { CachedTaskMutationService } from "../../cache/cached-write-services";
import { TaskMutationController } from "./task-mutation-controller";

const createRepository = new PostgresTaskCreateRepository();
const createService = new CachedTaskCreateService(createRepository);

const queryRepository = new PostgresTaskQueryRepository();
const queryService = new CachedTaskQueryService(queryRepository);

const controller = new TaskController(
    createService,
    queryService
);

const mutationRepository = new PostgresTaskMutationRepository();

const mutationService = new CachedTaskMutationService(
    mutationRepository
);

const mutationController = new TaskMutationController(
    mutationService
);

export const taskRouter = Router({
    mergeParams: true
});

taskRouter.post("/", controller.create);
taskRouter.get("/", controller.list);
taskRouter.get("/:taskId", controller.get);

taskRouter.patch(
    "/:taskId",
    mutationController.update
);

taskRouter.patch(
    "/:taskId/status",
    mutationController.changeStatus
);

taskRouter.patch(
    "/:taskId/assignee",
    mutationController.assign
);


const activityRepository = new PostgresActivityRepository();
const activityService = new ActivityService(activityRepository);
const activityController = new ActivityController(activityService);

taskRouter.get(
    "/:taskId/activities",
    activityController.list
);


const deleteRepository = new PostgresTaskDeleteRepository();
const deleteService = new CachedTaskDeleteService(deleteRepository);
const deleteController = new TaskDeleteController(deleteService);

taskRouter.delete(
    "/:taskId",
    deleteController.remove
);

