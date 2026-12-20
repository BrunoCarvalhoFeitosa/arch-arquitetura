
import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "O nome deve ter pelo menos 2 caracteres.")
    .max(100, "O nome deve ter no máximo 100 caracteres."),

  email: z
    .string()
    .trim()
    .email("Digite um endereço de e-mail válido.")
    .max(254, "O e-mail é muito longo."),

  phone: z
    .string()
    .min(1, "Informe seu telefone.")
    .min(10, "Informe um telefone válido."),

  message: z
    .string()
    .trim()
    .min(10, "A mensagem deve ter pelo menos 10 caracteres.")
    .max(3000, "A mensagem deve ter no máximo 3000 caracteres."),
});

export type ContactSchema = z.infer<typeof contactSchema>;
