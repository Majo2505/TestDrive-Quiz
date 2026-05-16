import { getAvailableDates, formatDateES } from "@/data/data";
import { ReservaData } from "@/types";

interface Props {
  formData: ReservaData;
  updateForm: (d: Partial<ReservaData>) => void;
  nextStep: () => void;
  prevStep: () => void;
}

export default function StepFecha({ formData, updateForm, nextStep, prevStep }: Props) {
  const dates = getAvailableDates();

  const handleSelect = (fecha: string) => {
    updateForm({ fecha, horario: "" }); // resetear horario al cambiar fecha
    setTimeout(nextStep, 250);
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-q-petroleo mb-1">Elegí una fecha</h2>
      <p className="text-gray-500 mb-6 text-sm">Disponibles de lunes a sábado, próximas 3 semanas</p>

      <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-8 gap-2">
        {dates.map((date) => {
          const { dia, numero, mes } = formatDateES(date);
          const selected = formData.fecha === date;
          return (
            <button
              key={date}
              onClick={() => handleSelect(date)}
              className={`p-2 rounded-xl border-2 flex flex-col items-center transition-all duration-200 ${
                selected
                  ? "border-q-verde bg-q-verde text-white shadow-md scale-105"
                  : "border-gray-200 bg-white hover:border-q-verde hover:bg-q-verde-suave"
              }`}
            >
              <span className={`text-xs font-medium ${selected ? "text-green-100" : "text-gray-400"}`}>
                {dia}
              </span>
              <span className={`text-xl font-black my-0.5 ${selected ? "text-white" : "text-q-petroleo"}`}>
                {numero}
              </span>
              <span className={`text-xs ${selected ? "text-green-100" : "text-gray-400"}`}>
                {mes}
              </span>
            </button>
          );
        })}
      </div>

      <button onClick={prevStep} className="mt-6 text-q-petroleo underline text-sm hover:text-q-petroleo-claro">
        ← Volver
      </button>
    </div>
  );
}