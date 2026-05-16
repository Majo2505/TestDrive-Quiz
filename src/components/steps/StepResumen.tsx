import { sucursales, vehiculos, formatDateES } from "@/data/data";
import { ReservaData } from "@/types";

interface Props {
  formData: ReservaData;
  nextStep: () => void;
  prevStep: () => void;
}

function FilaDetalle({ icon, label, value, sub }: { icon: string; label: string; value: string; sub?: string }) {
  return (
    <div className="flex items-start gap-4">
      <span className="text-xl mt-0.5">{icon}</span>
      <div>
        <p className="text-xs text-gray-400 uppercase tracking-wider font-medium">{label}</p>
        <p className="font-semibold text-q-petroleo capitalize">{value}</p>
        {sub && <p className="text-xs text-gray-400 mt-0.5">{sub}</p>}
      </div>
    </div>
  );
}

export default function StepResumen({ formData, nextStep, prevStep }: Props) {
  const sucursal = sucursales.find((s) => s.id === formData.sucursalId);
  const vehiculo = vehiculos.find((v) => v.id === formData.vehiculoId);
  const { largo } = formatDateES(formData.fecha);

  return (
    <div>
      <h2 className="text-2xl font-bold text-q-petroleo mb-1">Resumen de tu reserva</h2>
      <p className="text-gray-500 mb-6 text-sm">Verificá los detalles antes de continuar</p>

      <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
        {/* Header del vehículo */}
        <div className="bg-q-petroleo text-white px-6 py-5">
          <div className="flex items-center gap-4">
            <span className="text-5xl">
              <img src={vehiculo?.image} alt={vehiculo?.nombre} className="w-full h-full object-contain" />
            </span>
            <div>
              <h3 className="text-xl font-bold">{vehiculo?.nombre}</h3>
              <p className="text-cyan-200 text-sm">{vehiculo?.tipo}</p>
              <div className="flex gap-4 mt-2">
                <span className="text-xs text-green-300">🔋 {vehiculo?.autonomia}</span>
                <span className="text-xs text-green-300">🏎 {vehiculo?.velocidadMax}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Detalles */}
        <div className="p-6 space-y-5">
          <FilaDetalle icon="📍" label="Sucursal" value={sucursal?.nombre || ""} sub={sucursal?.direccion} />
          <div className="border-t border-gray-100" />
          <FilaDetalle icon="📅" label="Fecha" value={largo} />
          <div className="border-t border-gray-100" />
          <FilaDetalle icon="🕐" label="Horario" value={formData.horario + " hs"} sub="Duración: 30 a 45 minutos" />
        </div>

        <div className="bg-q-verde-suave px-6 py-4 text-sm text-q-verde font-semibold flex items-center gap-2">
          <span>✅</span>
          <span>Test drive gratuito y sin compromiso de compra</span>
        </div>
      </div>

      <div className="flex gap-3 mt-8">
        <button
          onClick={prevStep}
          className="py-3 px-6 rounded-xl border-2 border-gray-200 text-q-petroleo font-semibold hover:bg-gray-50 transition"
        >
          ← Modificar
        </button>
        <button
          onClick={nextStep}
          className="flex-grow py-3 rounded-xl bg-q-verde text-white font-bold hover:bg-q-verde-hover transition shadow-md text-base"
        >
          Continuar →
        </button>
      </div>
    </div>
  );
}