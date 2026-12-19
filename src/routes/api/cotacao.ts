import { createFileRoute } from "@tanstack/react-router";
import { Resend } from "resend";
import { z } from "zod";

const requestSchema = z.object({
  nome: z.string().trim().min(1).max(100),
  empresa: z.string().trim().min(1).max(150),
  email: z.string().trim().email().max(254),
  telefone: z.string().trim().max(30).optional().default(""),
  mensagem: z.string().trim().max(5000).optional().default(""),
  website: z.string().max(0).optional().default(""),
  submittedAt: z.number().finite(),
});

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    };
    return entities[character];
  });
}

function jsonResponse(body: object, status: number) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

export const Route = createFileRoute("/api/cotacao")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let payload: unknown;
        try {
          payload = await request.json();
        } catch {
          return jsonResponse({ error: "Dados inválidos." }, 400);
        }

        const parsed = requestSchema.safeParse(payload);
        if (!parsed.success) {
          return jsonResponse({ error: "Dados inválidos." }, 400);
        }

        const data = parsed.data;
        const elapsedMilliseconds = Date.now() - data.submittedAt;
        if (data.website || elapsedMilliseconds < 3000) {
          return jsonResponse({ error: "Solicitação não aceita." }, 400);
        }

        const apiKey = process.env.RESEND_API_KEY;
        const from = process.env.MAIL_FROM;
        const to = process.env.MAIL_TO;
        if (!apiKey || !from || !to) {
          console.error("Configuração de envio de e-mail ausente.");
          return jsonResponse({ error: "Serviço de envio indisponível." }, 500);
        }

        const text = [
          "Nova solicitação de cotação — Site SWH",
          "",
          `Nome: ${data.nome}`,
          `Empresa: ${data.empresa}`,
          `E-mail: ${data.email}`,
          `Telefone: ${data.telefone || "Não informado"}`,
          "",
          "Mensagem:",
          data.mensagem || "Não informada",
        ].join("\n");

        const html = `
          <h2>Nova solicitação de cotação — Site SWH</h2>
          <p><strong>Nome:</strong> ${escapeHtml(data.nome)}</p>
          <p><strong>Empresa:</strong> ${escapeHtml(data.empresa)}</p>
          <p><strong>E-mail:</strong> ${escapeHtml(data.email)}</p>
          <p><strong>Telefone:</strong> ${escapeHtml(data.telefone || "Não informado")}</p>
          <p><strong>Mensagem:</strong></p>
          <p>${escapeHtml(data.mensagem || "Não informada").replace(/\n/g, "<br>")}</p>
        `;

        let deliveryResult;
        try {
          const resend = new Resend(apiKey);
          deliveryResult = await resend.emails.send({
            from,
            to: [to],
            replyTo: data.email,
            subject: "Nova solicitação de cotação — Site SWH",
            text,
            html,
          });
        } catch (error) {
          console.error("Falha ao conectar ao serviço Resend.", error);
          return jsonResponse({ error: "Não foi possível enviar." }, 502);
        }

        if (deliveryResult.error) {
          console.error("Falha no serviço Resend.", deliveryResult.error);
          return jsonResponse({ error: "Não foi possível enviar." }, 502);
        }

        return jsonResponse({ success: true }, 200);
      },
    },
  },
});
