
import { z } from "zod";

export const checkoutFormSchema = z.object({
  firstName: z.string().min(2, { message: "Ім'я має містити не менше 2-х символів" }),
  lastName: z.string().min(2, { message: "Прізвище має містити не менше 2-х символів" }),
  email: z.string().email({ message: "Вкажіть коректну пошту" }),
  phone: z.string().length(19, { message: "Вкажіть коректний номер телефону" }).regex(/\d$/, { message: "Вкажіть коректний номер телефону" }),
  address: z.string().min(5, { message: "Вкажіть коректну адресу" }),
  comment: z.string().optional()
})

export type CheckoutFormValues = z.infer<typeof checkoutFormSchema>