import { UserProfile } from "./user-profile";

export class UserProfileBuilder {
    private readonly profile: UserProfile;

    constructor(username: string, email: string) {
        this.profile = {
            username,
            email
        };
    }

    setFullName(fullName: string): this {
        this.profile.fullName = fullName;
        return this;
    }

    setPhone(phone: string): this {
        this.profile.phone = phone;
        return this;
    }

    setAddress(address: string): this {
        this.profile.address = address;
        return this;
    }

    setAvatar(avatar: string): this {
        this.profile.avatar = avatar;
        return this;
    }

    build(): UserProfile {
        if (!this.profile.username.trim()) {
            throw new Error("Username is required");
        }

        if (!this.profile.email.trim()) {
            throw new Error("Email is required");
        }

        return { ...this.profile };
    }
}