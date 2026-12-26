import { IEmailService } from "./interfaces";

export class SMTPEmailService implements IEmailService {
    send(
        email: string,
        subject: string,
        message: string
    ): void {
        console.log("[SMTP Simulation]");
        console.log(`To: ${email}`);
        console.log(`Subject: ${subject}`);
        console.log(`Message: ${message}`);
    }
}