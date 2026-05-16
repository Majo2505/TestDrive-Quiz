import { useRouter } from "next/navigation";
import { vehiculos } from "@/data/data";
import { ReservaData } from "@/types";

interface Props {
  formData: ReservaData;
  updateForm: (d: Partial<ReservaData>) => void;
  nextStep: () => void;
  prevStep: () => void;
}

export default function StepVehiculo({ formData, updateForm, nextStep, prevStep }: Props) {
  const router = useRouter();

  const handleSelect = (id: string) => {
    updateForm({ vehiculoId: id });
    setTimeout(nextStep, 250);
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-q-petroleo mb-1">Elige el vehiculo</h2>
      <p className="text-gray-500 mb-6 text-sm">Cual queres probar?</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {vehiculos.map((v) => {
          const selected = formData.vehiculoId === v.id;
          return (
            <button
              key={v.id}
              onClick={() => handleSelect(v.id)}
              className={`p-5 rounded-2xl border-2 text-left transition-all duration-200 hover:shadow-lg ${
                selected
                  ? "border-q-verde bg-q-verde-suave shadow-md"
                  : "border-gray-200 bg-white hover:border-q-verde"
              }`}
            >
              <img
                src={v.image}
                alt={v.nombre}
                className="w-full h-36 object-cover rounded-xl mb-3"
              />
              <h3 className="font-bold text-q-petroleo text-lg">{v.nombre}</h3>
              <span className="inline-block text-xs bg-cyan-100 text-q-petroleo-claro px-2 py-0.5 rounded-full mt-1 mb-2 font-medium">
                {v.tipo}
              </span>
              <p className="text-sm text-gray-500 leading-relaxed">{v.descripcion}</p>
              <div className="flex gap-6 mt-4">
                <div>
                  <p className="text-xs text-gray-400">Autonomia</p>
                  <p className="text-sm font-bold text-q-verde">{v.autonomia}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400">Vel. max</p>
                  <p className="text-sm font-bold text-q-verde">{v.velocidadMax}</p>
                </div>
              </div>
            </button>
          );
        })}

        {/* Tarjeta especial — quiz */}
        <button
          onClick={() => router.push("/quiz")}
          className="p-5 rounded-2xl border-2 border-dashed border-q-petroleo-claro bg-gradient-to-br from-q-verde-suave to-cyan-50 text-left hover:shadow-lg hover:border-q-petroleo transition-all duration-200 flex flex-col justify-center items-center text-center gap-3"
        >
          <div className="w-14 h-14 bg-q-petroleo rounded-2xl flex items-center justify-center shadow-md">
            <span className="text-2xl">🎯</span>
          </div>
          <div>
            <h3 className="font-bold text-q-petroleo text-lg">No sabes cual?</h3>
            <p className="text-sm text-gray-500 mt-1 leading-relaxed">
              Hace el quiz y encuentra tu vehiculo ideal en 2 minutos
            </p>
          </div>
          <span className="inline-block bg-q-petroleo text-white text-xs font-bold px-4 py-2 rounded-full mt-1">
            Ir al quiz
          </span>
        </button>
      </div>

      <button
        onClick={prevStep}
        className="mt-6 text-q-petroleo underline text-sm hover:text-q-petroleo-claro"
      >
        Volver
      </button>
    </div>
  );
}