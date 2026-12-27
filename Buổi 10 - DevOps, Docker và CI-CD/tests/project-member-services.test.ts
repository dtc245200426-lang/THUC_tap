import test from "node:test";
import assert from "node:assert/strict";

import { ProjectService } from "../src/modules/projects/project-service";
import { MemberService } from "../src/modules/projects/member-service";
import { AppError } from "../src/shared/app-error";

import type {
    ProjectRepository,
    ProjectRecord
} from "../src/modules/projects/project-repository";

import type {
    MemberRepository,
    MemberRecord
} from "../src/modules/projects/member-repository";

const projectId = "11111111-1111-4111-8111-111111111111";
const ownerId = "22222222-2222-4222-8222-222222222222";
const memberId = "33333333-3333-4333-8333-333333333333";

const project: ProjectRecord = {
    id: projectId,
    name: "Test Project",
    description: "Unit Test",
    createdBy: ownerId,
    memberRole: "OWNER",
    createdAt: new Date(),
    updatedAt: new Date()
};

const member: MemberRecord = {
    userId: memberId,
    email: "member@example.test",
    fullName: "Test Member",
    role: "MEMBER",
    joinedAt: new Date()
};

function projectRepo(
    overrides: Partial<ProjectRepository> = {}
): ProjectRepository {
    return {
        create: async () => project,
        listForUser: async () => [project],
        findForMember: async () => project,
        update: async () => project,
        remove: async () => true,
        ...overrides
    };
}

function memberRepo(
    overrides: Partial<MemberRepository> = {}
): MemberRepository {
    return {
        list: async () => [member],
        add: async () => ({
            status: "ADDED",
            member
        }),
        remove: async () => "REMOVED",
        ...overrides
    };
}

const hasStatus = (code: number) =>
    (error: unknown) =>
        error instanceof AppError &&
        error.statusCode === code;

test("Project - Create successfully", async () => {

    const service = new ProjectService(
        projectRepo()
    );

    const result = await service.create(
        ownerId,
        {
            name: "Test Project",
            description: "Unit Test"
        }
    );

    assert.equal(result.id, projectId);
    assert.equal(result.memberRole, "OWNER");
});

test("Project - Reject empty name", async () => {

    const service = new ProjectService(
        projectRepo()
    );

    await assert.rejects(
        () => service.create(ownerId, {
            name: ""
        }),
        { name: "ZodError" }
    );
});

test("Project - List projects", async () => {

    const service = new ProjectService(
        projectRepo()
    );

    const result = await service.list(ownerId);

    assert.equal(result.length, 1);
});

test("Project - Get project detail", async () => {

    const service = new ProjectService(
        projectRepo()
    );

    const result = await service.get(
        ownerId,
        projectId
    );

    assert.equal(result.id, projectId);
});

test("Project - Not found", async () => {

    const service = new ProjectService(
        projectRepo({
            findForMember: async () => null
        })
    );

    await assert.rejects(
        () => service.get(ownerId, projectId),
        hasStatus(404)
    );
});

test("Project - Update successfully", async () => {

    const service = new ProjectService(
        projectRepo({
            update: async (id, userId, input) => {
                assert.equal(id, projectId);
                assert.equal(userId, ownerId);

                return {
                    ...project,
                    description: input.description ?? ""
                };
            }
        })
    );

    const result = await service.update(
        ownerId,
        projectId,
        { description: "Updated Project" }
    );

    assert.equal(
        result.description,
        "Updated Project"
    );
});

test("Project - Member cannot update", async () => {

    const service = new ProjectService(
        projectRepo({
            findForMember: async () => ({
                ...project,
                memberRole: "MEMBER"
            })
        })
    );

    await assert.rejects(
        () => service.update(
            memberId,
            projectId,
            { description: "Unauthorized" }
        ),
        hasStatus(403)
    );
});

test("Project - Update returns not found", async () => {

    const service = new ProjectService(
        projectRepo({
            update: async () => null
        })
    );

    await assert.rejects(
        () => service.update(
            ownerId,
            projectId,
            { description: "Update" }
        ),
        hasStatus(404)
    );
});

test("Project - Delete successfully", async () => {

    const service = new ProjectService(
        projectRepo()
    );

    await service.remove(ownerId, projectId);
});

test("Project - Delete returns not found", async () => {

    const service = new ProjectService(
        projectRepo({
            remove: async () => false
        })
    );

    await assert.rejects(
        () => service.remove(ownerId, projectId),
        hasStatus(404)
    );
});

test("Project - Member cannot delete", async () => {

    const service = new ProjectService(
        projectRepo({
            findForMember: async () => ({
                ...project,
                memberRole: "MEMBER"
            })
        })
    );

    await assert.rejects(
        () => service.remove(memberId, projectId),
        hasStatus(403)
    );
});

test("Member - List project members", async () => {

    const service = new MemberService(
        projectRepo({
            findForMember: async () => ({
                ...project,
                memberRole: "MEMBER"
            })
        }),
        memberRepo()
    );

    const result = await service.list(
        memberId,
        projectId
    );

    assert.equal(result.length, 1);
});

test("Member - Reject inaccessible project", async () => {

    const service = new MemberService(
        projectRepo({
            findForMember: async () => null
        }),
        memberRepo()
    );

    await assert.rejects(
        () => service.list(memberId, projectId),
        hasStatus(404)
    );
});

test("Member - Add successfully", async () => {

    const service = new MemberService(
        projectRepo(),
        memberRepo()
    );

    const result = await service.add(
        ownerId,
        projectId,
        { email: member.email }
    );

    assert.equal(result.userId, memberId);
});

test("Member - Reject invalid email", async () => {

    const service = new MemberService(
        projectRepo(),
        memberRepo()
    );

    await assert.rejects(
        () => service.add(
            ownerId,
            projectId,
            { email: "invalid-email" }
        ),
        { name: "ZodError" }
    );
});

test("Member - Non-owner cannot add member", async () => {

    const service = new MemberService(
        projectRepo({
            findForMember: async () => ({
                ...project,
                memberRole: "MEMBER"
            })
        }),
        memberRepo()
    );

    await assert.rejects(
        () => service.add(
            memberId,
            projectId,
            { email: member.email }
        ),
        hasStatus(403)
    );
});

const addErrors = [
    ["USER_NOT_FOUND", 404],
    ["ALREADY_MEMBER", 409],
    ["PROJECT_NOT_FOUND", 404]
] as const;

for (const [status, code] of addErrors) {

    test(`Member - Add: ${status}`, async () => {

        const service = new MemberService(
            projectRepo(),
            memberRepo({
                add: async () => ({ status })
            })
        );

        await assert.rejects(
            () => service.add(
                ownerId,
                projectId,
                { email: member.email }
            ),
            hasStatus(code)
        );
    });
}

test("Member - Remove successfully", async () => {

    const service = new MemberService(
        projectRepo(),
        memberRepo()
    );

    await service.remove(
        ownerId,
        projectId,
        memberId
    );
});

const removeErrors = [
    ["MEMBER_NOT_FOUND", 404],
    ["OWNER_CANNOT_BE_REMOVED", 409],
    ["HAS_ASSIGNED_TASKS", 409],
    ["PROJECT_NOT_FOUND", 404]
] as const;

for (const [result, code] of removeErrors) {

    test(`Member - Remove: ${result}`, async () => {

        const service = new MemberService(
            projectRepo(),
            memberRepo({
                remove: async () => result
            })
        );

        await assert.rejects(
            () => service.remove(
                ownerId,
                projectId,
                memberId
            ),
            hasStatus(code)
        );
    });
}
