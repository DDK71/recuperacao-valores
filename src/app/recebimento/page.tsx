"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Building2, QrCode } from "lucide-react";

export default function RecebimentoPage() {
  const router = useRouter();
  const [metodo, setMetodo] = useState<"pix" | "conta">("pix");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [pixTipo, setPixTipo] = useState("cpf");
  const [pixChave, setPixChave] = useState("");
  const [pixChave2, setPixChave2] = useState("");

  const [banco, setBanco] = useState("");
  const [agencia, setAgencia] = useState("");
  const [conta, setConta] = useState("");
  const [tipoConta, setTipoConta] = useState("corrente");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const payload = metodo === "pix" 
      ? { metodo, chave: pixChave, chave2: pixChave2, tipo: pixTipo }
      : { metodo, banco, agencia, conta, tipoConta };

    try {
      const res = await fetch("/api/recebimento", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (res.ok && data.ok) {
        sessionStorage.setItem("fv:recebimento", JSON.stringify(payload));
        router.push("/kyc");
      } else {
        setError(data.error || "Verifique os dados.");
      }
    } catch {
      setError("Falha de conexão.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-[1180px] px-4 py-7 lg:px-6">
      <header className="mt-4">
        <p className="eyebrow text-gov-blue">Etapa 4 de 5</p>
        <h1 className="mt-1.5 text-[clamp(1.75rem,4.6vw,2.5rem)]">Dados para recebimento</h1>
        <p className="mt-2 max-w-[62ch] text-[16px] text-gov-muted">
          Escolha como deseja receber o valor. O PIX é mais rápido, mas você também pode informar uma conta bancária.
        </p>
      </header>

      <form onSubmit={handleSubmit} className="mt-7 max-w-2xl border border-gov-line bg-white">
        <div className="border-b border-gov-line bg-gov-blue-tint px-5 py-3">
          <p className="eyebrow text-gov-blue">Método de recebimento</p>
        </div>

        <div className="p-5 sm:p-7">
          {error && <div className="alert alert-error mb-5">{error}</div>}

          <div className="mb-6 flex flex-col gap-3 sm:flex-row">
            <label className={`flex flex-1 cursor-pointer items-center gap-3 border-2 p-4 ${metodo === "pix" ? "border-gov-blue bg-gov-blue-tint" : "border-gov-line"}`}>
              <input type="radio" name="metodo" checked={metodo === "pix"} onChange={() => setMetodo("pix")} className="h-5 w-5 accent-gov-blue" />
              <QrCode className="h-6 w-6 text-gov-blue" />
              <span className="font-semibold">PIX (mais rápido)</span>
            </label>
            <label className={`flex flex-1 cursor-pointer items-center gap-3 border-2 p-4 ${metodo === "conta" ? "border-gov-blue bg-gov-blue-tint" : "border-gov-line"}`}>
              <input type="radio" name="metodo" checked={metodo === "conta"} onChange={() => setMetodo("conta")} className="h-5 w-5 accent-gov-blue" />
              <Building2 className="h-6 w-6 text-gov-blue" />
              <span className="font-semibold">Conta Bancária</span>
            </label>
          </div>

          {metodo === "pix" ? (
            <div className="space-y-5">
              <div>
                <label className="field-label">Tipo de chave PIX</label>
                <select className="field" value={pixTipo} onChange={(e) => setPixTipo(e.target.value)}>
                  <option value="cpf">CPF</option>
                  <option value="email">E-mail</option>
                  <option value="telefone">Telefone</option>
                  <option value="aleatoria">Chave Aleatória</option>
                </select>
              </div>
              <div>
                <label className="field-label">Chave PIX</label>
                <input className="field" value={pixChave} onChange={(e) => setPixChave(e.target.value)} placeholder="Digite a chave" />
              </div>
              <div>
                <label className="field-label">Confirme a Chave PIX</label>
                <input className="field" value={pixChave2} onChange={(e) => setPixChave2(e.target.value)} placeholder="Digite a chave novamente" />
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              <div>
                <label className="field-label">Banco</label>
                <select className="field" value={banco} onChange={(e) => setBanco(e.target.value)}>
                  <option value="">Selecione...</option>
                  <option value="001">001 - Banco do Brasil</option>
                  <option value="104">104 - Caixa Econômica</option>
                  <option value="341">341 - Itaú</option>
                  <option value="237">237 - Bradesco</option>
                  <option value="260">260 - Nubank</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="field-label">Agência</label>
                  <input className="field tnum" value={agencia} onChange={(e) => setAgencia(e.target.value)} placeholder="0000" />
                </div>
                <div>
                  <label className="field-label">Conta com dígito</label>
                  <input className="field tnum" value={conta} onChange={(e) => setConta(e.target.value)} placeholder="00000-0" />
                </div>
              </div>
              <div>
                <label className="field-label">Tipo de conta</label>
                <select className="field" value={tipoConta} onChange={(e) => setTipoConta(e.target.value)}>
                  <option value="corrente">Corrente</option>
                  <option value="poupanca">Poupança</option>
                </select>
              </div>
            </div>
          )}

          <button type="submit" disabled={loading} className="btn btn-primary btn-lg btn-block mt-6">
            {loading ? "Processando..." : "Continuar para verificação"}
            {!loading && <ArrowRight className="h-5 w-5" />}
          </button>
        </div>
      </form>
    </div>
  );
}
