import { Router } from "express";
import { taskRouter } from "../tasks/task-routes";

import { requireAuth } from "../../middlewares/auth-middleware";

import { PostgresProjectRepository } from "./project-repository";
import { CachedProjectWriteService } from "../../cache/cached-write-services";
import { ProjectController } from "./project-controller";

import { PostgresMemberRepository } from "./member-repository";
import { CachedMemberService } from "../../cache/cached-write-services";
import { MemberController } from "./member-controller";

const repository =
    new PostgresProjectRepository();

const service =
    new CachedProjectWriteService(repository);

const controller =
    new ProjectController(service);

const memberRepository =
    new PostgresMemberRepository();

const memberService =
    new CachedMemberService(
        repository,
        memberRepository
    );

const memberController =
    new MemberController(memberService);

export const projectRouter = Router();

projectRouter.use(requireAuth);
projectRouter.use("/:projectId/tasks", taskRouter);

projectRouter.post("/", controller.create);
projectRouter.get("/", controller.list);

projectRouter.get(
    "/:projectId",
    controller.get
);

projectRouter.patch(
    "/:projectId",
    controller.update
);

projectRouter.delete(
    "/:projectId",
    controller.remove
);

projectRouter.get(
    "/:projectId/members",
    memberController.list
);

projectRouter.post(
    "/:projectId/members",
    memberController.add
);

projectRouter.delete(
    "/:projectId/members/:userId",
    memberController.remove
);



