import * as z from "zod";

export const LoginFormSchema = z.object({
  userId: z
    .string()
    .refine(
      (userName) => !userName.includes(" "),
      "UserId cannot contain spaces"
    )
    .min(4, "UserId should have minimum 4 characters"),
  password: z
    .string()
    .refine(
      (password) => !password.includes(" "),
      "Password cannot contain spaces"
    )
    .min(4, "UserId should have minimum 4 characters"),
});

export type LoginFormSchema = z.infer<typeof LoginFormSchema>