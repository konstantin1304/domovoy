import { z } from 'zod';

export function createLoginSchema(messages: { email: string; password: string }) {
  return z.object({
    email: z.email(messages.email),
    password: z.string().min(8, messages.password),
  });
}

export type LoginFormValues = z.infer<ReturnType<typeof createLoginSchema>>;
