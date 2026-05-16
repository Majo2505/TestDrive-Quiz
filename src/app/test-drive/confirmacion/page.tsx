"use client";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";

const CODIGO = "123456";
const WA_NUMERO = "59160349973";

function Confirmacion() {
  const params = useSearchParams();
  const nombre = params.get("nombre") || "Cliente";
  const email = params.get("email") || "";
  const nombreCorto = nombre.split(" ")[0];

  const waTexto = encodeURIComponent(
    "Hola! Tengo una reserva de test drive con codigo " + CODIGO
  );
  const waLink = "https://wa.me/" + WA_NUMERO + "?text=" + waTexto;

  return (
    <div className="min-h-screen bg-gradient-to-br from-q-verde-suave via-white to-cyan-50 flex flex-col">
      <header className="bg-q-petroleo text-white shadow-lg">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center gap-3">
          <div className="w-8 h-8 bg-q-verde rounded-full flex items-center justify-center">
            <span className="text-sm font-black text-white">Q</span>
          </div>
          <h1 className="text-base font-bold">Quantum Motors</h1>
        </div>
      </header>

      <main className="flex-grow flex items-center justify-center px-4 py-12">
        <div className="max-w-md w-full">
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden">

            <div className="bg-q-verde px-6 py-8 text-center">
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-5xl">🎉</span>
              </div>
              <h2 className="text-2xl font-black text-white">¡Reserva confirmada!</h2>
              <p className="text-green-100 mt-1 text-sm">
                ¡Hola {nombreCorto}! Tu test drive está reservado.
              </p>
            </div>

            <div className="p-6 space-y-5">

              <div className="bg-q-verde-suave border-2 border-q-verde rounded-2xl p-5 text-center">
                <p className="text-xs text-gray-500 uppercase tracking-widest font-medium mb-2">
                  Tu código de confirmación
                </p>
                <p className="text-6xl font-black text-q-verde tracking-[0.3em]">
                  {CODIGO}
                </p>
                <p className="text-xs text-gray-400 mt-3">
                  Presentá este código al llegar a la sucursal
                </p>
              </div>

              {email !== "" && (
                <div className="flex items-start gap-3 bg-blue-50 rounded-xl px-4 py-3">
                  <span className="text-lg">📧</span>
                  <p className="text-xs text-blue-700">
                    Te enviamos los detalles de tu reserva a{" "}
                    <strong>{email}</strong>
                  </p>
                </div>
              )}

              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                <p className="font-semibold text-amber-800 text-sm mb-2">
                  📋 Recordá traer:
                </p>
                <ul className="text-xs text-amber-700 space-y-1.5 list-disc list-inside">
                  <li>Cédula de identidad original</li>
                  <li>Licencia de conducir vigente</li>
                  <li>Este código de confirmación</li>
                  <li>Presentarte 10 minutos antes</li>
                </ul>
              </div>

              <div className="space-y-3 pt-2">
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#25D366] text-white font-semibold hover:bg-[#1ebe5d] transition shadow-sm text-sm"
                >
                  <span>💬</span> Confirmar por WhatsApp
                </a>
                <Link
                  href="/test-drive"
                  className="flex items-center justify-center w-full py-3 rounded-xl border-2 border-q-petroleo text-q-petroleo font-semibold hover:bg-q-petroleo hover:text-white transition text-sm"
                >
                  Agendar otro test drive
                </Link>
              </div>

            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default function ConfirmacionPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <p className="text-q-petroleo">Cargando...</p>
        </div>
      }
    >
      <Confirmacion />
    </Suspense>
  );
}