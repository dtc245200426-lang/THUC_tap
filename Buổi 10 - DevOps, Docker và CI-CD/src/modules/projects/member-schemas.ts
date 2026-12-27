import { z } from "zod";

export const addMemberSchema = z.object({

    email: z.string()
        .trim()
        .toLowerCase()
        .max(254)
        .pipe(z.email())

}).strict();

export const memberIdSchema = z.uuid();
