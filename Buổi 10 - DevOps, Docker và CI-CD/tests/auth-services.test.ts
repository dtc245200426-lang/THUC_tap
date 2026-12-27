import test from "node:test";
import assert from "node:assert/strict";

import { RegistrationService } from "../src/modules/auth/registration-service";
import { LoginService } from "../src/modules/auth/login-service";
import { SessionService } from "../src/modules/auth/session-service";

import {
    JwtTokenService,
    hashRefreshToken
} from "../src/modules/auth/token-service";

import {
    BcryptPasswordHasher
} from "../src/modules/auth/password-hasher";

import type {
    PasswordHasher
} from "../src/modules/auth/password-hasher";

import type {
    UserRepository,
    PublicUser
} from "../src/modules/users/user-repository";

import type {
    SessionRepository
} from "../src/modules/auth/session-repository";

import { AppError } from "../src/shared/app-error";

const userId = "11111111-1111-4111-8111-111111111111";
const sessionId = "22222222-2222-4222-8222-222222222222";

const user: PublicUser = {
    id: userId,
    email: "user@example.test",
    fullName: "Test User",
    createdAt: new Date()
};

const password = "TestPassword123!";

const userRecord = {
    ...user,
    passwordHash: "mock-hash"
};

const input = {
    email: user.email,
    fullName: user.fullName,
    password
};

const hasher: PasswordHasher = {
    hash: async () => "mock-hash",
    verify: async () => true
};

function userRepo(
    overrides: Partial<UserRepository> = {}
): UserRepository {
    return {
        create: async () => user,
        findByEmail: async () => userRecord,
        ...overrides
    };
}

function sessionRepo(
    overrides: Partial<SessionRepository> = {}
): SessionRepository {
    return {
        create: async () => {},
        rotate: async () => true,
        revoke: async () => {},
        findActiveUser: async () => user,
        ...overrides
    };
}

const tokens = new JwtTokenService();

const hasStatus = (code: number) =>
    (error: unknown) =>
        error instanceof AppError &&
        error.statusCode === code;

test("Register - Successful registration", async () => {

    const service = new RegistrationService(
        userRepo({
            create: async (data) => {
                assert.equal(data.email, user.email);
                assert.equal(data.passwordHash, "mock-hash");

                return user;
            }
        }),
        hasher
    );

    const result = await service.register(input);

    assert.equal(result.id, userId);
    assert.equal("passwordHash" in result, false);
});

test("Register - Duplicate email", async () => {

    const service = new RegistrationService(
        userRepo({
            create: async () => null
        }),
        hasher
    );

    await assert.rejects(
        () => service.register(input),
        hasStatus(409)
    );
});

test("Register - Invalid email", async () => {

    const service = new RegistrationService(
        userRepo(),
        hasher
    );

    await assert.rejects(
        () => service.register({
            ...input,
            email: "invalid-email"
        }),
        { name: "ZodError" }
    );
});

test("Register - Reject short password", async () => {

    const service = new RegistrationService(
        userRepo(),
        hasher
    );

    await assert.rejects(
        () => service.register({
            ...input,
            password: "123"
        }),
        { name: "ZodError" }
    );
});

test("Login - Successful login", async () => {

    let sessionCreated = false;

    const service = new LoginService(
        userRepo(),
        hasher,
        sessionRepo({
            create: async (session) => {

                assert.equal(session.userId, userId);
                assert.match(
                    session.tokenHash,
                    /^[a-f0-9]{64}$/
                );

                sessionCreated = true;
            }
        }),
        tokens
    );

    const result = await service.login({
        email: user.email,
        password
    });

    assert.equal(result.tokenType, "Bearer");
    assert.equal(result.user.id, userId);
    assert.equal("passwordHash" in result.user, false);

    assert.ok(result.accessToken);
    assert.ok(result.refreshToken);

    assert.equal(sessionCreated, true);
});

test("Login - User not found", async () => {

    const service = new LoginService(
        userRepo({
            findByEmail: async () => null
        }),
        hasher,
        sessionRepo(),
        tokens
    );

    await assert.rejects(
        () => service.login({
            email: user.email,
            password
        }),
        hasStatus(401)
    );
});

test("Login - Incorrect password", async () => {

    const service = new LoginService(
        userRepo(),
        {
            ...hasher,
            verify: async () => false
        },
        sessionRepo(),
        tokens
    );

    await assert.rejects(
        () => service.login({
            email: user.email,
            password: "IncorrectPassword!"
        }),
        hasStatus(401)
    );
});

test("Login - Reject invalid input", async () => {

    const service = new LoginService(
        userRepo(),
        hasher,
        sessionRepo(),
        tokens
    );

    await assert.rejects(
        () => service.login({
            email: user.email,
            password: ""
        }),
        { name: "ZodError" }
    );
});

test("JWT - Issue and verify access token", () => {

    const issued = tokens.issue(
        userId,
        sessionId
    );

    const claims = tokens.verifyAccess(
        issued.accessToken
    );

    assert.equal(claims.sub, userId);
    assert.equal(claims.sid, sessionId);
    assert.equal(claims.kind, "access");
    assert.ok(claims.exp > claims.iat);
});

test("JWT - Verify refresh token", () => {

    const issued = tokens.issue(
        userId,
        sessionId
    );

    const claims = tokens.verifyRefresh(
        issued.refreshToken
    );

    assert.equal(claims.sub, userId);
    assert.equal(claims.sid, sessionId);
    assert.equal(claims.kind, "refresh");
});

test("JWT - Reject invalid token", () => {

    assert.throws(
        () => tokens.verifyAccess("invalid-token"),
        hasStatus(401)
    );
});

test("JWT - Reject wrong token type", () => {

    const issued = tokens.issue(
        userId,
        sessionId
    );

    assert.throws(
        () => tokens.verifyAccess(
            issued.refreshToken
        ),
        hasStatus(401)
    );

    assert.throws(
        () => tokens.verifyRefresh(
            issued.accessToken
        ),
        hasStatus(401)
    );
});

test("JWT - SHA256 refresh token hash", () => {

    const hash = hashRefreshToken(
        "example-test-token"
    );

    assert.match(hash, /^[a-f0-9]{64}$/);

    assert.equal(
        hash,
        hashRefreshToken("example-test-token")
    );

    assert.notEqual(
        hash,
        hashRefreshToken("different-token")
    );
});

test("Session - Rotate refresh token", async () => {

    const issued = tokens.issue(
        userId,
        sessionId
    );

    let rotated = false;

    const service = new SessionService(
        sessionRepo({
            rotate: async (data) => {

                assert.equal(data.id, sessionId);
                assert.equal(data.userId, userId);

                assert.equal(
                    data.oldTokenHash,
                    hashRefreshToken(issued.refreshToken)
                );

                assert.notEqual(
                    data.oldTokenHash,
                    data.newTokenHash
                );

                rotated = true;

                return true;
            }
        }),
        tokens
    );

    const result = await service.refresh({
        refreshToken: issued.refreshToken
    });

    assert.ok(result.accessToken);

    assert.notEqual(
        result.refreshToken,
        issued.refreshToken
    );

    assert.equal(rotated, true);
});

test("Session - Reject reused refresh token", async () => {

    const issued = tokens.issue(
        userId,
        sessionId
    );

    const service = new SessionService(
        sessionRepo({
            rotate: async () => false
        }),
        tokens
    );

    await assert.rejects(
        () => service.refresh({
            refreshToken: issued.refreshToken
        }),
        hasStatus(401)
    );
});

test("Session - Reject empty refresh token", async () => {

    const service = new SessionService(
        sessionRepo(),
        tokens
    );

    await assert.rejects(
        () => service.refresh({
            refreshToken: ""
        }),
        { name: "ZodError" }
    );
});

test("Session - Logout revokes session", async () => {

    let revoked = false;

    const service = new SessionService(
        sessionRepo({
            revoke: async (id, uid) => {

                assert.equal(id, sessionId);
                assert.equal(uid, userId);

                revoked = true;
            }
        }),
        tokens
    );

    await service.logout(
        sessionId,
        userId
    );

    assert.equal(revoked, true);
});

test("Bcrypt - Hash and verify password", async () => {

    const bcrypt = new BcryptPasswordHasher();

    const hash = await bcrypt.hash(password);

    assert.notEqual(hash, password);
    assert.equal(hash.length, 60);

    assert.equal(
        await bcrypt.verify(password, hash),
        true
    );

    assert.equal(
        await bcrypt.verify("wrong-password", hash),
        false
    );
});
