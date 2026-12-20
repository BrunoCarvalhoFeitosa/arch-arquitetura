
import { Resend } from "resend";
import type { ContactData } from "@/types/contact-form.types";

const resend = new Resend(process.env.RESEND_API_KEY);

const SITE_URL = "https://bruno-carvalho-feitosa-arch-arquitetura.vercel.app";

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[char];
  });

export async function sendContactEmail({
  name,
  email,
  phone,
  message,
}: ContactData) {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safePhone = escapeHtml(phone || "Não informado");
  const safeMessage = escapeHtml(message).replace(/\r?\n/g, "<br>");

  const { data, error } = await resend.emails.send({
    from: "Arch - Arquitetura <onboarding@resend.dev>",
    to: process.env.RESEND_TO!,
    replyTo: email,
    subject: `Novo contato de ${name} - Arch Arquitetura`,
    html: `
      <!DOCTYPE html>
      <html lang="pt-BR">
        <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <title>Novo contato - Arch Arquitetura</title>
        </head>
        <body style="
          margin: 0;
          padding: 0;
          background-color: #141414;
          font-family: Arial, Helvetica, sans-serif;
          color: #ffffff;
        ">
          <table
            role="presentation"
            width="100%"
            cellpadding="0"
            cellspacing="0"
            border="0"
            style="
              background-color: #141414;
              padding: 40px 16px;
            "
          >
            <tr>
              <td align="center">
                <table
                  role="presentation"
                  width="100%"
                  cellpadding="0"
                  cellspacing="0"
                  border="0"
                  style="
                    max-width: 640px;
                    background-color: #141414;
                  "
                >

                  <!-- HEADER -->
                  <tr>
                    <td style="
                      background-color: #191919;
                      padding: 28px 32px;
                      border-bottom: 1px solid #333333;
                    ">
                      <table
                        role="presentation"
                        width="100%"
                        cellpadding="0"
                        cellspacing="0"
                        border="0"
                      >
                        <tr>
                          <td valign="middle">
                            <a
                              href="${SITE_URL}"
                              target="_blank"
                              style="
                                color: #ffffff;
                                text-decoration: none;
                                font-size: 32px;
                                font-weight: 600;
                                letter-spacing: -2px;
                              "
                            >
                              Arch
                            </a>
                          </td>
                          <td align="right" valign="middle">
                            <a href="${SITE_URL}"
                              style="color:#ffffff;text-decoration:none;font-size:11px;margin-left:8px;">
                              Projetos
                            </a>
                            <a href="${SITE_URL}"
                              style="color:#ffffff;text-decoration:none;font-size:11px;margin-left:8px;">
                              Produtos
                            </a>
                            <a href="${SITE_URL}"
                              style="color:#ffffff;text-decoration:none;font-size:11px;margin-left:8px;">
                              Decorados
                            </a>
                            <a href="${SITE_URL}"
                              style="color:#ffffff;text-decoration:none;font-size:11px;margin-left:8px;">
                              Fale conosco
                            </a>
                            <a href="${SITE_URL}"
                              style="color:#ffffff;text-decoration:none;font-size:11px;margin-left:8px;">
                              Nossa história
                            </a>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>

                  <!-- CONTENT -->
                  <tr>
                    <td style="padding: 40px 32px;">
                      <p style="
                        margin: 0 0 16px;
                        color: #858585;
                        font-size: 11px;
                        letter-spacing: 2px;
                        text-transform: uppercase;
                      ">
                        Novo contato · Arch Arquitetura
                      </p>
                      <h1 style="
                        margin: 0 0 16px;
                        color: #ffffff;
                        font-size: 32px;
                        line-height: 1.2;
                        font-weight: 500;
                        letter-spacing: -1px;
                      ">
                        Nova mensagem recebida.
                      </h1>
                      <p style="
                        margin: 0 0 36px;
                        color: #999999;
                        font-size: 14px;
                        line-height: 1.7;
                      ">
                        Uma nova pessoa entrou em contato através do formulário do nosso site.
                      </p>

                      <!-- CONTACT DETAILS -->
                      <p style="
                        margin: 0 0 14px;
                        color: #858585;
                        font-size: 11px;
                        letter-spacing: 2px;
                        text-transform: uppercase;
                      ">
                        Informações do contato
                      </p>
                      <table
                        role="presentation"
                        width="100%"
                        cellpadding="0"
                        cellspacing="0"
                        border="0"
                        style="
                          background-color: #191919;
                          border: 1px solid #292929;
                        "
                      >
                        <tr>
                          <td style="padding: 20px 24px;">
                            <p style="
                              margin: 0 0 8px;
                              color: #777777;
                              font-size: 10px;
                              letter-spacing: 1.5px;
                            ">
                              NOME
                            </p>
                            <p style="
                              margin: 0;
                              color: #ffffff;
                              font-size: 15px;
                            ">
                              ${safeName}
                            </p>
                          </td>
                        </tr>
                        <tr>
                          <td style="
                            padding: 20px 24px;
                            border-top: 1px solid #333333;
                          ">
                            <p style="
                              margin: 0 0 8px;
                              color: #777777;
                              font-size: 10px;
                              letter-spacing: 1.5px;
                            ">
                              E-MAIL
                            </p>
                            <a
                              href="mailto:${safeEmail}"
                              style="
                                color: #ffffff;
                                font-size: 15px;
                                text-decoration: none;
                              "
                            >
                              ${safeEmail}
                            </a>
                          </td>
                        </tr>
                        <tr>
                          <td style="
                            padding: 20px 24px;
                            border-top: 1px solid #333333;
                          ">
                            <p style="
                              margin: 0 0 8px;
                              color: #777777;
                              font-size: 10px;
                              letter-spacing: 1.5px;
                            ">
                              TELEFONE
                            </p>
                            <p style="
                              margin: 0;
                              color: #ffffff;
                              font-size: 15px;
                            ">
                              ${safePhone}
                            </p>
                          </td>
                        </tr>
                      </table>

                      <!-- MESSAGE -->
                      <p style="
                        margin: 36px 0 14px;
                        color: #858585;
                        font-size: 11px;
                        letter-spacing: 2px;
                        text-transform: uppercase;
                      ">
                        Mensagem enviada
                      </p>
                      <table
                        role="presentation"
                        width="100%"
                        cellpadding="0"
                        cellspacing="0"
                        border="0"
                        style="
                          background-color: #191919;
                          border: 1px solid #292929;
                        "
                      >
                        <tr>
                          <td style="padding: 24px;">
                            <p style="
                              margin: 0;
                              color: #d4d4d4;
                              font-size: 14px;
                              line-height: 1.8;
                              word-break: break-word;
                            ">
                              ${safeMessage}
                            </p>
                          </td>
                        </tr>
                      </table>
                      <p style="
                        margin: 28px 0 0;
                        color: #777777;
                        font-size: 12px;
                        line-height: 1.7;
                      ">
                        Você pode responder diretamente a este e-mail
                        para entrar em contato com o visitante.
                      </p>
                    </td>
                  </tr>

                  <!-- FOOTER -->
                  <tr>
                    <td style="
                      padding: 24px 32px;
                      border-top: 1px solid #333333;
                      background-color: #191919;
                    ">
                      <a
                        href="${SITE_URL}"
                        style="
                          color: #ffffff;
                          font-size: 18px;
                          font-weight: 600;
                          letter-spacing: -1px;
                          text-decoration: none;
                        "
                      >
                        Arch
                      </a>
                      <p style="
                        margin: 8px 0 0;
                        color: #777777;
                        font-size: 11px;
                        line-height: 1.6;
                      ">
                        Arquitetura e design.
                        <br />
                        © Arch Arquitetura. Todos os direitos reservados.
                      </p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </body>
      </html>
    `,
  });

  if (error) {
    throw new Error(error.message);
  }

  return data;
}
