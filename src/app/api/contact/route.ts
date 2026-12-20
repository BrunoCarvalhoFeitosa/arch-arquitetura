
import { NextResponse } from "next/server";
import { contactSchema } from "@/schemas/contact-form.schema";
import { sendContactEmail } from "@/utils/send-mail";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const validation = contactSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        {
          error: "Dados inválidos.",
          issues: validation.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = validation.data;

    await sendContactEmail(data);

    return NextResponse.json(
      { message: "Mensagem enviada com sucesso!" },
      { status: 200 }
    );

  } catch (error) {
    console.error("Erro ao processar contato:", error);

    return NextResponse.json(
      { error: "Não foi possível enviar sua mensagem." },
      { status: 500 }
    );
  }
}
