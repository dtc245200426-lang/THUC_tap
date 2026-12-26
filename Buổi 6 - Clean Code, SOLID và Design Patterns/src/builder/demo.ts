import { UserProfileBuilder } from "./user-profile-builder";

console.log("=== BUILDER PATTERN ===");

const basicProfile = new UserProfileBuilder(
    "user01",
    "user01@example.com"
).build();

console.log("\n=== BASIC PROFILE ===");
console.log(JSON.stringify(basicProfile, null, 2));

const fullProfile = new UserProfileBuilder(
    "user02",
    "user02@example.com"
)
    .setFullName("Nguyen Van An")
    .setPhone("0901234567")
    .setAddress("Ha Noi")
    .setAvatar("avatar.png")
    .build();

console.log("\n=== FULL PROFILE ===");
console.log(JSON.stringify(fullProfile, null, 2));

console.log("\n=== VALIDATION ===");

try {
    new UserProfileBuilder(
        "",
        "user@example.com"
    ).build();
} catch (error) {
    if (error instanceof Error) {
        console.log(error.message);
    }
}