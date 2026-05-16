"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ReservaData } from "@/types";
import { addReserva, initDemoBookings } from "@/lib/bookings";
import StepIndicator from "@/components/StepIndicator";
import StepSucursal from "@/components/steps/StepSucursal";
import StepVehiculo from "@/components/steps/StepVehiculo";
import StepFecha from "@/components/steps/StepFecha";
import StepHorario from "@/components/steps/StepHorario";
import StepResumen from "@/components/steps/StepResumen";
import StepContacto from "@/components/steps/StepContacto";

const PASOS = ["Sucursal", "Vehículo", "Fecha", "Horario", "Resumen", "Tus datos"];

const FORM_INICIAL: ReservaData = {
  sucursalId: "",
  vehiculoId: "",
  fecha: "",
  horario: "",
  nombre: "",
  email: "",
  telefono: "",
  fechaNacimiento: "",
  tieneLicencia: false,
};

export default function TestDrivePage() {
  const router = useRouter();
  const [paso, setPaso] = useState(0);
  const [formData, setFormData] = useState<ReservaData>(FORM_INICIAL);

  useEffect(() => {
    initDemoBookings();
  }, []);

  const updateForm = (data: Partial<ReservaData>) => {
    setFormData((prev) => ({ ...prev, ...data }));
  };

  const next = () => setPaso((p) => p + 1);
  const prev = () => setPaso((p) => p - 1);

  const handleConfirm = () => {
    addReserva({
      sucursalId: formData.sucursalId,
      vehiculoId: formData.vehiculoId,
      fecha: formData.fecha,
      horario: formData.horario,
    });
    router.push(
      `/test-drive/confirmacion?nombre=${encodeURIComponent(formData.nombre)}&email=${encodeURIComponent(formData.email)}`
    );
  };

  const renderPaso = () => {
    switch (paso) {
      case 0: return <StepSucursal formData={formData} updateForm={updateForm} nextStep={next} />;
      case 1: return <StepVehiculo formData={formData} updateForm={updateForm} nextStep={next} prevStep={prev} />;
      case 2: return <StepFecha formData={formData} updateForm={updateForm} nextStep={next} prevStep={prev} />;
      case 3: return <StepHorario formData={formData} updateForm={updateForm} nextStep={next} prevStep={prev} />;
      case 4: return <StepResumen formData={formData} nextStep={next} prevStep={prev} />;
      case 5: return <StepContacto formData={formData} updateForm={updateForm} onConfirm={handleConfirm} prevStep={prev} />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-q-verde-suave via-white to-cyan-50">
      {/* Header */}
      <header className="bg-q-petroleo text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-q-verde rounded-full flex items-center justify-center">
              <span className="text-sm font-black text-white">Q</span>
            </div>
            <div>
              <h1 className="text-base font-bold leading-tight">Quantum Motors</h1>
              <p className="text-xs text-cyan-300">Agenda tu Test Drive</p>
            </div>
          </div>
          <span className="text-xs text-cyan-200 hidden sm:block">
            Paso {paso + 1} de {PASOS.length}
          </span>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8">
        <div className="mb-8">
          <StepIndicator currentStep={paso} steps={PASOS} />
        </div>

        {/* Card del paso */}
        <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-6 sm:p-8 shadow-sm border border-white">
          {renderPaso()}
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-gray-400 mt-8">
          ⚡ Quantum Motors · Electromovilidad en Bolivia
        </p>
      </main>
    </div>
  );
}