import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const frame = body.frame;

    if (!frame || !frame.startsWith("data:image/")) {
      return Response.json({ error: "Frame inválido." }, { status: 422 });
    }

    return Response.json({ ok: true, aprovado: true });
  } catch {
    return Response.json({ error: "Erro no servidor." }, { status: 500 });
  }
}
