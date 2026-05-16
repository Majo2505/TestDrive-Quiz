interface Props {
  currentStep: number;
  steps: string[];
}

export default function StepIndicator({ currentStep, steps }: Props) {
  return (
    <div className="w-full px-2">
      <div className="flex items-start justify-between relative">
        {/* barra de progreso */}
        <div className="absolute top-4 left-4 right-4 h-0.5 bg-gray-200 z-0">
          <div
            className="h-full bg-q-verde transition-all duration-500"
            style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
          />
        </div>

        {steps.map((label, i) => (
          <div key={i} className="flex flex-col items-center z-10 flex-1">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                i < currentStep
                  ? "bg-q-verde text-white"
                  : i === currentStep
                  ? "bg-q-petroleo text-white ring-4 ring-q-verde-claro"
                  : "bg-gray-200 text-gray-400"
              }`}
            >
              {i < currentStep ? "✓" : i + 1}
            </div>
            <span
              className={`text-xs mt-1 hidden sm:block text-center leading-tight ${
                i === currentStep
                  ? "text-q-petroleo font-semibold"
                  : i < currentStep
                  ? "text-q-verde"
                  : "text-gray-400"
              }`}
            >
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}