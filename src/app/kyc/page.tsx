"use client";

import { useRef, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Camera, CheckCircle2, XCircle, ShieldCheck } from "lucide-react";

const CHALLENGE_STEPS = [
  "Olhe fixamente para a câmera",
  "Vire o rosto lentamente para a esquerda",
  "Vire o rosto lentamente para a direita",
  "Olhe levemente para cima",
  "Olhe levemente para baixo",
  "Aproxime o rosto da câmera",
  "Afaste o rosto da câmera",
];

export default function KycPage() {
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [status, setStatus] = useState<"idle" | "camera" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  
  // Controle da prova de vivacidade
  const [currentStep, setCurrentStep] = useState(-1);
  const [isChallengeComplete, setIsChallengeComplete] = useState(false);

  useEffect(() => {
    return () => {
      if (stream) stream.getTracks().forEach((track) => track.stop());
    };
  }, [stream]);

  useEffect(() => {
    if (status === "camera" && stream && videoRef.current) {
      videoRef.current.srcObject = stream;
      videoRef.current.play().catch((e) => console.error("Erro ao reproduzir vídeo:", e));
    }
  }, [status, stream]);

  // Timer da prova de vivacidade
  useEffect(() => {
    if (status === "camera" && currentStep >= 0 && currentStep < CHALLENGE_STEPS.length) {
      const timer = setTimeout(() => {
        if (currentStep === CHALLENGE_STEPS.length - 1) {
          setIsChallengeComplete(true);
        }
        setCurrentStep((prev) => prev + 1);
      }, 2500); // 2.5 segundos por instrução
      return () => clearTimeout(timer);
    }
  }, [status, currentStep]);

  async function iniciarCamera() {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: { ideal: 640 }, height: { ideal: 480 } },
      });
      setStream(mediaStream);
      setStatus("camera");
      setCurrentStep(0); // Inicia o desafio
    } catch (err) {
      alert("Não foi possível acessar a câmera. Verifique as permissões e se o site está em HTTPS.");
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
          Para sua segurança, vamos realizar uma prova de vivacidade. Siga as instruções na tela.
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
              <li className="mb-2">• Você precisará mover a cabeça conforme as instruções.</li>
            </ul>
            <button onClick={iniciarCamera} className="btn btn-primary btn-lg mt-6">
              <Camera className="h-5 w-5" /> Iniciar verificação
            </button>
          </>
        )}

        {status === "camera" && (
          <div>
            {/* Instrução Atual */}
            <div className="mb-4 min-h-[48px] flex items-center justify-center">
              {isChallengeComplete ? (
                <p className="text-[18px] font-bold text-gov-green animate-pulse">
                  Perfeito! Você pode capturar a foto agora.
                </p>
              ) : (
                <div>
                  <p className="text-[12px] font-bold uppercase tracking-wider text-gov-muted mb-1">
                    Passo {currentStep + 1} de {CHALLENGE_STEPS.length}
                  </p>
                  <p className="text-[20px] font-bold text-gov-blue-dark">
                    {CHALLENGE_STEPS[currentStep]}
                  </p>
                </div>
              )}
            </div>

            <div className="relative mx-auto aspect-[4/3] w-full max-w-sm overflow-hidden rounded-lg bg-black shadow-inner">
              <video ref={videoRef} autoPlay muted playsInline className="h-full w-full object-cover" />
              {/* Elipse guia */}
              <div className={`absolute inset-[10%_20%] rounded-[50%] border-4 border-dashed pointer-events-none transition-colors duration-300 ${
                isChallengeComplete ? "border-gov-green" : "border-gov-yellow/80"
              }`} />
              
              {/* Barra de progresso */}
              {!isChallengeComplete && (
                <div className="absolute bottom-0 left-0 h-1 bg-gov-yellow transition-all duration-300" 
                     style={{ width: `${((currentStep + 1) / CHALLENGE_STEPS.length) * 100}%` }} />
              )}
            </div>

            <button 
              onClick={capturarFoto} 
              disabled={!isChallengeComplete}
              className={`btn btn-lg mt-6 w-full transition-all duration-300 ${
                isChallengeComplete ? "btn-primary" : "btn-outline opacity-50 cursor-not-allowed"
              }`}
            >
              {isChallengeComplete ? "Capturar e verificar" : "Aguarde as instruções..."}
            </button>
          </div>
        )}

        {status === "loading" && (
          <div className="py-10">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-gov-blue border-t-transparent"></div>
            <p className="mt-4 font-semibold text-gov-blue-dark">Analisando biometria facial...</p>
          </div>
        )}

        {status === "success" && (
          <div>
            <CheckCircle2 className="mx-auto h-16 w-16 text-gov-green" />
            <h2 className="mt-4 text-[22px] text-gov-green">Verificação aprovada!</h2>
            <p className="mt-2 text-[15px] text-gov-muted">Sua identidade e vivacidade foram confirmadas.</p>
            <button onClick={() => router.push("/app-seguranca")} className="btn btn-primary btn-lg mt-6 w-full">
              Concluir e ver próximos passos
            </button>
          </div>
        )}

        {status === "error" && (
          <div>
            <XCircle className="mx-auto h-16 w-16 text-gov-red" />
            <h2 className="mt-4 text-[22px] text-gov-red">Falha na verificação</h2>
            <p className="mt-2 text-[15px] text-gov-muted">{errorMsg}</p>
            <button onClick={() => { setStatus("idle"); setErrorMsg(""); setCurrentStep(-1); setIsChallengeComplete(false); }} className="btn btn-outline btn-lg mt-6 w-full">
              Tentar novamente
            </button>
          </div>
        )}
      </div>
    </div>
  );
}