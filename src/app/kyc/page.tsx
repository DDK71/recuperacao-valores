"use client";

import { useRef, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Camera, CheckCircle2, XCircle, ShieldCheck } from "lucide-react";

export default function KycPage() {
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [status, setStatus] = useState<"idle" | "camera" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    return () => {
      if (stream) stream.getTracks().forEach((track) => track.stop());
    };
  }, [stream]);

  async function iniciarCamera() {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: 640, height: 480 },
      });
      setStream(mediaStream);
      if (videoRef.current) videoRef.current.srcObject = mediaStream;
      setStatus("camera");
    } catch (err) {
      alert("Não foi possível acessar a câmera. Verifique as permissões e se está em HTTPS.");
    }
  }

  async function capturarFoto() {
    if (!videoRef.current) return;
    setStatus("loading");

    const canvas = document.createElement("canvas");
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;
    const ctx = canvas.getContext("2d");
    ctx?.drawImage(videoRef.current, 0, 0);
    const frame = canvas.toDataURL("image/jpeg", 0.8);

    if (stream) stream.getTracks().forEach((track) => track.stop());

    try {
      const res = await fetch("/api/kyc", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ frame }),
      });
      const data = await res.json();

      if (data.aprovado) {
        setStatus("success");
        sessionStorage.setItem("fv:kyc", "aprovado");
      } else {
        setStatus("error");
        setErrorMsg("Não foi possível confirmar sua identidade. Tente novamente.");
      }
    } catch {
      setStatus("error");
      setErrorMsg("Erro de conexão ao verificar.");
    }
  }

  return (
    <div className="mx-auto max-w-[1180px] px-4 py-7 lg:px-6">
      <header className="mt-4">
        <p className="eyebrow text-gov-blue">Etapa 5 de 5</p>
        <h1 className="mt-1.5 text-[clamp(1.75rem,4.6vw,2.5rem)]">Verificação Facial</h1>
        <p className="mt-2 max-w-[62ch] text-[16px] text-gov-muted">
          Para sua segurança, precisamos confirmar sua identidade. Nenhuma imagem é armazenada.
        </p>
      </header>

      <div className="mt-7 max-w-xl border border-gov-line bg-white p-6 text-center sm:p-8">
        {status === "idle" && (
          <>
            <ShieldCheck className="mx-auto h-16 w-16 text-gov-blue" />
            <h2 className="mt-4 text-[22px]">Antes de começar</h2>
            <ul className="mx-auto mt-4 max-w-sm text-left text-[15px] text-gov-muted">
              <li className="mb-2">• Ambiente bem iluminado.</li>
              <li className="mb-2">• Sem óculos escuros, boné ou máscara.</li>
              <li className="mb-2">• Olhe diretamente para a câmera.</li>
            </ul>
            <button onClick={iniciarCamera} className="btn btn-primary btn-lg mt-6">
              <Camera className="h-5 w-5" /> Iniciar verificação
            </button>
          </>
        )}

        {status === "camera" && (
          <div>
            <div className="relative mx-auto aspect-[4/3] w-full max-w-sm overflow-hidden rounded-lg bg-black">
              <video ref={videoRef} autoPlay muted playsInline className="h-full w-full object-cover" />
              <div className="absolute inset-[10%_20%] rounded-[50%] border-4 border-dashed border-gov-yellow/80 pointer-events-none" />
            </div>
            <p className="mt-4 text-[15px] text-gov-muted">Enquadre seu rosto na elipse.</p>
            <button onClick={capturarFoto} className="btn btn-primary btn-lg mt-4">
              Capturar e verificar
            </button>
          </div>
        )}

        {status === "loading" && (
          <div className="py-10">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-gov-blue border-t-transparent"></div>
            <p className="mt-4 font-semibold text-gov-blue-dark">Analisando sua imagem...</p>
          </div>
        )}

        {status === "success" && (
          <div>
            <CheckCircle2 className="mx-auto h-16 w-16 text-gov-green" />
            <h2 className="mt-4 text-[22px] text-gov-green">Verificação aprovada!</h2>
            <p className="mt-2 text-[15px] text-gov-muted">Sua identidade foi confirmada com sucesso.</p>
            <button onClick={() => router.push("/app-seguranca")} className="btn btn-primary btn-lg mt-6">
              Concluir e ver próximos passos
            </button>
          </div>
        )}

        {status === "error" && (
          <div>
            <XCircle className="mx-auto h-16 w-16 text-gov-red" />
            <h2 className="mt-4 text-[22px] text-gov-red">Falha na verificação</h2>
            <p className="mt-2 text-[15px] text-gov-muted">{errorMsg}</p>
            <button onClick={() => { setStatus("idle"); setErrorMsg(""); }} className="btn btn-outline btn-lg mt-6">
              Tentar novamente
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
