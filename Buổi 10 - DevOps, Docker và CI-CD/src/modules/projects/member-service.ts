import { AppError } from "../../shared/app-error";

import {
    projectIdSchema
} from "./project-schemas";

import {
    addMemberSchema,
    memberIdSchema
} from "./member-schemas";

import type {
    ProjectRepository
} from "./project-repository";

import type {
    MemberRepository
} from "./member-repository";

export class MemberService {

    constructor(
        private readonly projects: ProjectRepository,
        private readonly members: MemberRepository
    ) {}

    private async checkAccess(
        userId: string,
        projectId: string,
        ownerRequired: boolean
    ): Promise<void> {

        const project =
            await this.projects.findForMember(
                projectId,
                userId
            );

        if (!project) {
            throw new AppError(
                404,
                "PROJECT_NOT_FOUND",
                "Project not found"
            );
        }

        if (
            ownerRequired &&
            project.memberRole !== "OWNER"
        ) {
            throw new AppError(
                403,
                "FORBIDDEN",
                "Project owner permission required"
            );
        }
    }

    async list(
        userId: string,
        inputId: unknown
    ) {

        const projectId =
            projectIdSchema.parse(inputId);

        await this.checkAccess(
            userId,
            projectId,
            false
        );

        return this.members.list(
            projectId,
            userId
        );
    }

    async add(
        userId: string,
        inputId: unknown,
        input: unknown
    ) {

        const projectId =
            projectIdSchema.parse(inputId);

        const data = addMemberSchema.parse(input);

        await this.checkAccess(
            userId,
            projectId,
            true
        );

        const result = await this.members.add(
            projectId,
            userId,
            data.email
        );

        switch (result.status) {

            case "ADDED":
                return result.member;

            case "USER_NOT_FOUND":
                throw new AppError(
                    404,
                    "USER_NOT_FOUND",
                    "User not found"
                );

            case "ALREADY_MEMBER":
                throw new AppError(
                    409,
                    "ALREADY_MEMBER",
                    "User is already a project member"
                );

            default:
                throw new AppError(
                    404,
                    "PROJECT_NOT_FOUND",
                    "Project not found"
                );
        }
    }

    async remove(
        userId: string,
        inputId: unknown,
        inputMemberId: unknown
    ): Promise<void> {

        const projectId =
            projectIdSchema.parse(inputId);

        const memberId =
            memberIdSchema.parse(inputMemberId);

        await this.checkAccess(
            userId,
            projectId,
            true
        );

        const result = await this.members.remove(
            projectId,
            userId,
            memberId
        );

        switch (result) {

            case "REMOVED":
                return;

            case "OWNER_CANNOT_BE_REMOVED":
                throw new AppError(
                    409,
                    "OWNER_CANNOT_BE_REMOVED",
                    "Project owner cannot be removed"
                );

            case "HAS_ASSIGNED_TASKS":
                throw new AppError(
                    409,
                    "HAS_ASSIGNED_TASKS",
                    "Reassign tasks before removing member"
                );

            case "MEMBER_NOT_FOUND":
                throw new AppError(
                    404,
                    "MEMBER_NOT_FOUND",
                    "Project member not found"
                );

            default:
                throw new AppError(
                    404,
                    "PROJECT_NOT_FOUND",
                    "Project not found"
                );
        }
    }
}
