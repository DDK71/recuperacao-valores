import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const metodo = body.metodo;

    if (metodo === "pix") {
      if (!body.chave || body.chave !== body.chave2) {
        return Response.json({ error: "As chaves PIX não conferem." }, { status: 422 });
      }
    } else if (metodo === "conta") {
      if (!body.banco || !body.agencia || !body.conta) {
        return Response.json({ error: "Preencha os dados bancários." }, { status: 422 });
      }
    } else {
      return Response.json({ error: "Método inválido." }, { status: 422 });
    }

    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: "Erro no servidor." }, { status: 500 });
  }
}
