import { z } from "zod";

export const passwordSchema = z.string().min(6, { message: "Пароль має містити не менше 6-и символів" })

export const loginFormSchema = z.object({
  email: z.string().email({ message: "Вкажіть коректну пошту" }),
  password: passwordSchema,
})

export const registerFormSchema = loginFormSchema.merge(z.object({
  fullName: z.string().min(4, { message: "Введіть ім'я та прізвище" }),
  confirmPassword: passwordSchema
})).refine(
  (data) => data.password === data.confirmPassword,
  {
    message: "Паролі не співпадають",
    path: ["confirmPassword"]
  }
)

export const profileFormSchema = z.object({
  email: z.string().email({ message: "Вкажіть коректну пошту" }).optional(),
  fullName: z.string().min(4, { message: "Введіть ім'я та прізвище" }).optional(),
  password: passwordSchema.optional().or(z.literal('')),
  confirmPassword: passwordSchema.optional().or(z.literal(''))
}).refine(
  (data) => !data.password || data.password === data.confirmPassword,
  {
    message: "Паролі не співпадають",
    path: ["confirmPassword"]
  }
)

export type LoginFormValues = z.infer<typeof loginFormSchema>
export type RegisterFormValues = z.infer<typeof registerFormSchema>
export type ProfileFormValues = z.infer<typeof profileFormSchema>