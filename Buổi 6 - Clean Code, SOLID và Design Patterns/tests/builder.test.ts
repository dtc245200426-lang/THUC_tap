import { test } from "node:test";
import assert from "node:assert/strict";

import { UserProfileBuilder } from "../src/builder/user-profile-builder";

test("Build basic user profile", () => {
    const profile = new UserProfileBuilder(
        "user01",
        "user01@example.com"
    ).build();

    assert.equal(profile.username, "user01");
    assert.equal(profile.email, "user01@example.com");
    assert.equal(profile.fullName, undefined);
});

test("Build full user profile", () => {
    const profile = new UserProfileBuilder(
        "user02",
        "user02@example.com"
    )
        .setFullName("Nguyen Van An")
        .setPhone("0901234567")
        .setAddress("Ha Noi")
        .setAvatar("avatar.png")
        .build();

    assert.equal(profile.fullName, "Nguyen Van An");
    assert.equal(profile.phone, "0901234567");
    assert.equal(profile.address, "Ha Noi");
    assert.equal(profile.avatar, "avatar.png");
});

test("Reject empty username", () => {
    assert.throws(
        () => new UserProfileBuilder(
            "",
            "user@example.com"
        ).build(),
        /Username is required/
    );
});

test("Reject empty email", () => {
    assert.throws(
        () => new UserProfileBuilder(
            "user01",
            ""
        ).build(),
        /Email is required/
    );
});

test("Build independent profile objects", () => {
    const builder = new UserProfileBuilder(
        "user01",
        "user01@example.com"
    );

    const profile1 = builder
        .setFullName("User One")
        .build();

    const profile2 = builder
        .setFullName("User Two")
        .build();

    assert.notStrictEqual(profile1, profile2);
    assert.equal(profile1.fullName, "User One");
    assert.equal(profile2.fullName, "User Two");
});