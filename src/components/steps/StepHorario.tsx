    "use client";
import { useEffect, useState } from "react";
import { HORARIOS } from "@/data/data";
import { getHorariosDisponibles } from "@/lib/bookings";
import { ReservaData } from "@/types";
import { formatDateES } from "@/data/data";

interface Props {
  formData: ReservaData;
  updateForm: (d: Partial<ReservaData>) => void;
  nextStep: () => void;
  prevStep: () => void;
}

export default function StepHorario({ formData, updateForm, nextStep, prevStep }: Props) {
  const [disponibles, setDisponibles] = useState<string[]>([]);

  useEffect(() => {
    const lista = getHorariosDisponibles(
      formData.sucursalId,
      formData.vehiculoId,
      formData.fecha,
      HORARIOS
    );
    setDisponibles(lista);
  }, [formData.sucursalId, formData.vehiculoId, formData.fecha]);

  const handleSelect = (horario: string) => {
    updateForm({ horario });
    setTimeout(nextStep, 250);
  };

  const { largo } = formatDateES(formData.fecha);

  return (
    <div>
      <h2 className="text-2xl font-bold text-q-petroleo mb-1">Elegí un horario</h2>
      <p className="text-gray-500 text-sm">
        Fecha:{" "}
        <span className="font-semibold text-q-verde capitalize">{largo}</span>
      </p>
      <p className="text-xs text-gray-400 mt-1 mb-6">
        ⏱ Duración del test drive: 30 a 45 minutos
      </p>

      {disponibles.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-2xl border border-gray-100">
          <p className="text-4xl mb-3">😔</p>
          <p className="text-gray-600 font-medium">No hay horarios disponibles para esta fecha.</p>
          <p className="text-gray-400 text-sm mt-1">Probá con otro día.</p>
          <button
            onClick={prevStep}
            className="mt-4 text-q-petroleo underline text-sm hover:text-q-petroleo-claro"
          >
            Elegir otra fecha
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
            {HORARIOS.map((h) => {
              const libre = disponibles.includes(h);
              const selected = formData.horario === h;
              return (
                <button
                  key={h}
                  onClick={() => libre && handleSelect(h)}
                  disabled={!libre}
                  className={`py-3 px-2 rounded-xl border-2 font-semibold text-sm transition-all duration-200 ${
                    !libre
                      ? "border-gray-100 bg-gray-50 text-gray-300 cursor-not-allowed"
                      : selected
                      ? "border-q-verde bg-q-verde text-white shadow-md scale-105"
                      : "border-gray-200 bg-white hover:border-q-verde hover:bg-q-verde-suave text-q-petroleo"
                  }`}
                >
                  {h}
                  {!libre && (
                    <span className="block text-xs font-normal mt-0.5 text-gray-300">
                      Ocupado
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <button onClick={prevStep} className="mt-6 text-q-petroleo underline text-sm hover:text-q-petroleo-claro">
            ← Volver
          </button>
        </>
      )}
    </div>
  );
}