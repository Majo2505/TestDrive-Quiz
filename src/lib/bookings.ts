export interface Reserva {
  id: string;
  sucursalId: string;
  vehiculoId: string;
  fecha: string;
  horario: string;
}

const STORAGE_KEY = "quantum_reservas";
const DEMO_KEY = "quantum_demo_ok";

// Carga algunos slots ocupados de demo para que se note el filtrado
export function initDemoBookings() {
  if (typeof window === "undefined") return;
  if (localStorage.getItem(DEMO_KEY)) return;

  const manana = new Date();
  manana.setDate(manana.getDate() + 1);
  while (manana.getDay() === 0) manana.setDate(manana.getDate() + 1);
  const fecha = manana.toISOString().split("T")[0];

  const demos: Reserva[] = [
    { id: "d1", sucursalId: "cbba-1", vehiculoId: "nexus-plus", fecha, horario: "09:00" },
    { id: "d2", sucursalId: "cbba-1", vehiculoId: "nexus-plus", fecha, horario: "10:00" },
    { id: "d3", sucursalId: "cbba-1", vehiculoId: "kaiyi-e5",   fecha, horario: "09:00" },
    { id: "d4", sucursalId: "lpz-1",  vehiculoId: "flash-ride", fecha, horario: "14:00" },
  ];

  localStorage.setItem(STORAGE_KEY, JSON.stringify(demos));
  localStorage.setItem(DEMO_KEY, "true");
}

export function getReservas(): Reserva[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function addReserva(r: Omit<Reserva, "id">): Reserva {
  const nueva: Reserva = { ...r, id: Math.random().toString(36).slice(2) };
  const lista = getReservas();
  lista.push(nueva);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(lista));
  return nueva;
}

export function getHorariosDisponibles(
  sucursalId: string,
  vehiculoId: string,
  fecha: string,
  todos: string[]
): string[] {
  const reservas = getReservas();
  return todos.filter(
    (h) =>
      !reservas.some(
        (r) =>
          r.sucursalId === sucursalId &&
          r.vehiculoId === vehiculoId &&
          r.fecha === fecha &&
          r.horario === h
      )
  );
}