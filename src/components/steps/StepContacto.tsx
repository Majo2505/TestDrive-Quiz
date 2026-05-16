"use client";
import { useState } from "react";
import { ReservaData } from "@/types";

interface Props {
  formData: ReservaData;
  updateForm: (d: Partial<ReservaData>) => void;
  onConfirm: () => void;
  prevStep: () => void;
}

function Campo({
  label,
  placeholder,
  value,
  onChange,
  error,
  type = "text",
  max,
}: {
  label: string;
  placeholder?: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  type?: string;
  max?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        max={max}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full px-4 py-3 rounded-xl border-2 text-gray-800 outline-none transition-all ${
          error
            ? "border-red-400 bg-red-50 focus:border-red-500"
            : "border-gray-200 bg-white focus:border-q-verde"
        }`}
      />
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
}

export default function StepContacto({ formData, updateForm, onConfirm, prevStep }: Props) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const calcularEdad = (fechaNac: string): number => {
    const hoy = new Date();
    const nac = new Date(fechaNac);
    let edad = hoy.getFullYear() - nac.getFullYear();
    const cumplioEsteAnio =
      hoy.getMonth() > nac.getMonth() ||
      (hoy.getMonth() === nac.getMonth() && hoy.getDate() >= nac.getDate());
    if (!cumplioEsteAnio) edad--;
    return edad;
  };

  const validate = (): boolean => {
    const errs: Record<string, string> = {};

    if (!formData.nombre.trim() || formData.nombre.trim().length < 3)
      errs.nombre = "Ingresá tu nombre completo";

    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email))
      errs.email = "Ingresá un correo electrónico válido";

    if (!formData.telefono.trim() || formData.telefono.replace(/\D/g, "").length < 7)
      errs.telefono = "Ingresá un teléfono válido";

    if (!formData.fechaNacimiento) {
      errs.fechaNacimiento = "La fecha de nacimiento es requerida";
    } else if (calcularEdad(formData.fechaNacimiento) < 18) {
      errs.fechaNacimiento = "Debés ser mayor de 18 años para hacer el test drive";
    }

    if (!formData.tieneLicencia)
      errs.tieneLicencia = "Necesitás licencia de conducir vigente para el test drive";

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onConfirm();
    }, 1200);
  };

  const hoy = new Date();
  const maxFechaNac = new Date(hoy.getFullYear() - 18, hoy.getMonth(), hoy.getDate())
    .toISOString()
    .split("T")[0];

  return (
    <div>
      <h2 className="text-2xl font-bold text-q-petroleo mb-1">Tus datos de contacto</h2>
      <p className="text-gray-500 mb-6 text-sm">
        Completá el formulario para confirmar tu reserva
      </p>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-5">
        <Campo
          label="Nombre completo"
          placeholder="Ej: María García Flores"
          value={formData.nombre}
          onChange={(v) => updateForm({ nombre: v })}
          error={errors.nombre}
        />
        <Campo
          label="Correo electrónico"
          type="email"
          placeholder="tu@correo.com"
          value={formData.email}
          onChange={(v) => updateForm({ email: v })}
          error={errors.email}
        />
        <Campo
          label="Teléfono / WhatsApp"
          type="tel"
          placeholder="+591 7xxxxxxx"
          value={formData.telefono}
          onChange={(v) => updateForm({ telefono: v })}
          error={errors.telefono}
        />
        <Campo
          label="Fecha de nacimiento (debés ser mayor de 18 años)"
          type="date"
          value={formData.fechaNacimiento}
          onChange={(v) => updateForm({ fechaNacimiento: v })}
          error={errors.fechaNacimiento}
          max={maxFechaNac}
        />

        {/* Checkbox licencia */}
        <div>
          <label className="flex items-start gap-3 cursor-pointer group">
            <input
              type="checkbox"
              checked={formData.tieneLicencia}
              onChange={(e) => updateForm({ tieneLicencia: e.target.checked })}
              className="mt-1 h-5 w-5 rounded accent-q-verde cursor-pointer"
            />
            <span className="text-sm text-gray-700 group-hover:text-q-petroleo transition">
              Confirmo que cuento con{" "}
              <strong className="text-q-petroleo">licencia de conducir vigente</strong> y la
              presentaré al momento del test drive.
            </span>
          </label>
          {errors.tieneLicencia && (
            <p className="text-red-500 text-xs mt-1 ml-8">{errors.tieneLicencia}</p>
          )}
        </div>

        {/* Condiciones */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
          <p className="font-semibold text-amber-800 text-sm mb-2">📋 Condiciones del test drive</p>
          <ul className="text-xs text-amber-700 space-y-1 list-disc list-inside">
            <li>Mayor de 18 años obligatorio</li>
            <li>Licencia de conducir vigente</li>
            <li>Duración: 30 a 45 minutos</li>
            <li>Totalmente gratuito y sin compromiso de compra</li>
            <li>Presentarse 10 minutos antes del horario reservado</li>
          </ul>
        </div>
      </div>

      <div className="flex gap-3 mt-6">
        <button
          onClick={prevStep}
          disabled={loading}
          className="py-3 px-6 rounded-xl border-2 border-gray-200 text-q-petroleo font-semibold hover:bg-gray-50 transition disabled:opacity-50"
        >
          ← Volver
        </button>
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="flex-grow py-4 rounded-xl bg-q-verde text-white font-bold hover:bg-q-verde-hover transition shadow-md text-base disabled:opacity-70"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
              </svg>
              Confirmando...
            </span>
          ) : (
            "🎉 Confirmar Test Drive"
          )}
        </button>
      </div>
    </div>
  );
}