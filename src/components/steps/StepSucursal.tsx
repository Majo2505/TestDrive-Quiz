import { sucursales } from "@/data/data";
import { ReservaData } from "@/types";

interface Props {
  formData: ReservaData;
  updateForm: (d: Partial<ReservaData>) => void;
  nextStep: () => void;
}

export default function StepSucursal({ formData, updateForm, nextStep }: Props) {
  const handleSelect = (id: string) => {
    updateForm({ sucursalId: id });
    setTimeout(nextStep, 250);
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-q-petroleo mb-1">Elegí tu sucursal</h2>
      <p className="text-gray-500 mb-6 text-sm">Seleccioná dónde querés realizar el test drive</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {sucursales.map((s) => {
          const selected = formData.sucursalId === s.id;
          return (
            <button
              key={s.id}
              onClick={() => handleSelect(s.id)}
              className={`p-5 rounded-2xl border-2 text-left transition-all duration-200 hover:shadow-lg ${
                selected
                  ? "border-q-verde bg-q-verde-suave shadow-md"
                  : "border-gray-200 bg-white hover:border-q-verde"
              }`}
            >
              <div className="flex items-start gap-3">
                <span className="text-2xl mt-0.5">📍</span>
                <div>
                  <h3 className="font-bold text-q-petroleo">{s.nombre}</h3>
                  <p className="text-sm text-gray-500 mt-0.5">{s.ciudad}</p>
                  <p className="text-xs text-gray-400 mt-1">{s.direccion}</p>
                  <p className="text-xs text-q-verde font-semibold mt-2">{s.horario}</p>
                  <p className="text-xs text-gray-400">{s.telefono}</p>
                </div>
              </div>
              {selected && (
                <div className="mt-3 flex items-center gap-1 text-q-verde text-xs font-semibold">
                  <span>✅</span> Seleccionada
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}