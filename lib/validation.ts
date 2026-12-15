import { z } from "zod";

export const emailSchema = z
  .email()
  .max(254)
  .transform((value) => value.trim().toLowerCase());

export const passwordSchema = z.string().min(10).max(200);

export const credentialsSchema = z
  .object({ email: emailSchema, password: passwordSchema })
  .strict();

export const emailOnlySchema = z.object({ email: emailSchema }).strict();
