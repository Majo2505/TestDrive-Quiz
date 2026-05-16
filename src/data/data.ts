export interface Sucursal {
  id: string;
  nombre: string;
  direccion: string;
  ciudad: string;
  telefono: string;
  horario: string;
}

export interface Vehiculo {
  id: string;
  nombre: string;
  tipo: string;
  autonomia: string;
  velocidadMax: string;
  descripcion: string;
  image: string;
}

export const sucursales: Sucursal[] = [
  {
    id: "cbba-1",
    nombre: "Showroom Cochabamba",
    direccion: "Av. Blanco Galindo Km 5, Quillacollo",
    ciudad: "Cochabamba",
    telefono: "+591 4 456-7890",
    horario: "Lun–Sáb  8:30–18:30",
  },
  {
    id: "lpz-1",
    nombre: "Sucursal La Paz",
    direccion: "Av. Arce N° 2631, Sopocachi",
    ciudad: "La Paz",
    telefono: "+591 2 234-5678",
    horario: "Lun–Sáb  9:00–18:00",
  },
  {
    id: "elalto-1",
    nombre: "Sucursal El Alto",
    direccion: "Av. Juan Pablo II, Ciudad Satélite",
    ciudad: "El Alto",
    telefono: "+591 2 281-0000",
    horario: "Lun–Sáb  9:00–17:30",
  },
  {
    id: "oru-1",
    nombre: "Sucursal Oruro",
    direccion: "Av. 6 de Octubre N° 1200",
    ciudad: "Oruro",
    telefono: "+591 2 525-1234",
    horario: "Lun–Sáb  9:00–17:00",
  },
];

export const vehiculos: Vehiculo[] = [
  // --- AUTOS ---
  {
    id: "VH001",
    nombre: "E4 Montañero",
    tipo: "Auto Eléctrico",
    autonomia: "100 km",
    velocidadMax: "55 km/h",
    descripcion: "Auto 100% eléctrico con tracción posterior (4x2), capacidad para 3 asientos y batería LFP de 100 Ah. Ideal para terrenos urbanos exigentes.",
    image: "https://tuquantum.com/wp-content/uploads/2025/12/e4-montanero.png" // URL base inicial reutilizada
  },
  {
    id: "VH002",
    nombre: "Nexus",
    tipo: "Auto Eléctrico",
    autonomia: "205 km",
    velocidadMax: "100 km/h",
    descripcion: "Automóvil urbano premium con 5 puertas, doble pantalla táctil compatible con Android Auto y Apple CarPlay, y excelente autonomía.",
    image: "https://tuquantum.com/wp-content/uploads/2025/12/nexus.png"
  },
  {
    id: "nexus-plus", // Mantenido tu ID inicial
    nombre: "Nexus Plus",
    tipo: "Auto Eléctrico",
    autonomia: "205 km",
    velocidadMax: "120 km/h",
    descripcion: "El modelo más completo de Quantum. 5 puertas, pantalla flotante de 9\", sensores de parqueo y una velocidad máxima de 120 km/h.",
    image: "https://tuquantum.com/wp-content/uploads/2025/12/nexus-plus.png" // Mantenida URL exacta del principio
  },
  {
    id: "kaiyi-equte", // Mantenido tu ID inicial
    nombre: "Kaiyi E-QUTE",
    tipo: "Auto Eléctrico SUV",
    autonomia: "300 km",
    velocidadMax: "130 km/h",
    descripcion: "SUV eléctrico premium con tecnología de vanguardia, pantalla de 10.25\", carga rápida en 46 minutos y seguridad avanzada con 2 airbags y ABS+EBD.",
    image: "https://tuquantum.com/wp-content/uploads/2025/12/Kaiyi-Equte.png" // Mantenida URL exacta del principio
  },

  // --- CAMIONES ---
  {
    id: "VH005",
    nombre: "ION Nueva Generación",
    tipo: "Camión Eléctrico",
    autonomia: "220 km",
    velocidadMax: "72 km/h",
    descripcion: "Camión urbano de alta eficiencia. Capacidad de carga de 600 kg. Disponible en versiones de Caja Seca, Refrigerada o Congeladora.",
    image: "https://tuquantum.com/wp-content/uploads/2025/12/Ion.png"
  },
  {
    id: "VH006",
    nombre: "ION Plus Nueva Generación",
    tipo: "Camión Eléctrico",
    autonomia: "170 km",
    velocidadMax: "80 km/h",
    descripcion: "Potencia peak de 60 kW y capacidad para 1.400 kg de carga útil. Cuenta con sistema de carga rápida en tan solo 40 minutos.",
    image: "https://tuquantum.com/wp-content/uploads/2025/12/Ion-PLus.png"
  },
  {
    id: "VH007",
    nombre: "ION Pro Nueva Generación",
    tipo: "Camión Eléctrico",
    autonomia: "280 km",
    velocidadMax: "80 km/h",
    descripcion: "El gigante de la familia comercial con batería de 55 kWh. Soporta hasta 2.000 kg de carga y ofrece un rendimiento insuperable.",
    image: "https://tuquantum.com/wp-content/uploads/2025/12/Ion-Pro.png"
  },

  // --- TRIMOTOS ---
  {
    id: "colibri", // Mantenido tu ID inicial
    nombre: "Colibrí",
    tipo: "Trimoto",
    autonomia: "120 km",
    velocidadMax: "55 km/h",
    descripcion: "Perfecto para delivery y transporte de carga urbana. Robusto, económico, con transmisión automática con reversa y cámara de retroceso.",
    image: "https://tuquantum.com/wp-content/uploads/2025/12/colibri.png" // Mantenida URL exacta del principio
  },

  // --- MOTOCICLETAS Y SCOOTERS ---
  {
    id: "VH010",
    nombre: "TS Street Hunter PRO",
    tipo: "Motocicleta Eléctrica",
    autonomia: "150 km",
    velocidadMax: "90 km/h",
    descripcion: "Diseño deportivo agresivo con autonomía extendida de 150 km, batería de litio removible y doble sensor de bloqueo.",
    image: "https://tuquantum.com/wp-content/uploads/2025/12/ts-street-hunter-pro.png"
  },
  {
    id: "VH011",
    nombre: "TC Wanderer PRO",
    tipo: "Motocicleta Eléctrica",
    autonomia: "80 km",
    velocidadMax: "90 km/h",
    descripcion: "Estilo neo-retro premium con potente motor de 4100 W, 3 velocidades automáticas y panel digital integrado.",
    image: "https://tuquantum.com/wp-content/uploads/2025/12/tc-wanderer-pro.png"
  }
];

export const HORARIOS = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "14:00", "14:30", "15:00", "15:30", "16:00", "16:30",
];

const DIAS_ES = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
const MESES_ES = ["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"];

export function getAvailableDates(): string[] {
  const dates: string[] = [];
  const current = new Date();
  current.setHours(0, 0, 0, 0);
  current.setDate(current.getDate() + 1); // empezar desde mañana

  while (dates.length < 16) {
    if (current.getDay() !== 0) { // excluir domingos
      dates.push(current.toISOString().split("T")[0]);
    }
    current.setDate(current.getDate() + 1);
  }
  return dates;
}

export function formatDateES(dateStr: string) {
  const d = new Date(dateStr + "T12:00:00");
  return {
    dia: DIAS_ES[d.getDay()],
    numero: d.getDate(),
    mes: MESES_ES[d.getMonth()],
    largo: d.toLocaleDateString("es-BO", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    }),
  };
}