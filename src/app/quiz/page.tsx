"use client";
import { useState } from "react";
import Link from "next/link";

const PREGUNTAS = [
  {
    id: "uso",
    pregunta: "Para que usaras tu vehiculo principalmente?",
    sub: "Elige la opcion que mejor te describe",
    opciones: [
      { valor: "personal", label: "Movilidad personal", desc: "Trabajo, universidad, mandados diarios" },
      { valor: "delivery", label: "Delivery / reparto", desc: "Mensajeria o entrega de productos" },
      { valor: "familia", label: "Uso familiar", desc: "Transportar familia o varios pasajeros" },
      { valor: "carga", label: "Transporte de carga", desc: "Mover mercaderia o productos pesados" },
    ],
  },
  {
    id: "pasajeros",
    pregunta: "Cuantas personas viajan contigo habitualmente?",
    sub: "Contate a vos mismo",
    opciones: [
      { valor: "solo", label: "Solo yo", desc: "Siempre viajo solo" },
      { valor: "dos", label: "Yo + 1 persona", desc: "Llevo un acompanante ocasionalmente" },
      { valor: "familia", label: "3 a 5 personas", desc: "Viajamos en familia" },
      { valor: "carga", label: "Principalmente carga", desc: "Priorizo el espacio de carga" },
    ],
  },
  {
    id: "presupuesto",
    pregunta: "Cual es tu presupuesto disponible?",
    sub: "En bolivianos (Bs)",
    opciones: [
      { valor: "bajo", label: "Hasta Bs 20.000", desc: "Busco algo economico y funcional" },
      { valor: "medio", label: "Bs 20.000 a 75.000", desc: "Quiero calidad a buen precio" },
      { valor: "alto", label: "Bs 75.000 a 150.000", desc: "Puedo invertir en algo mejor" },
      { valor: "premium", label: "Mas de Bs 150.000", desc: "Busco lo mejor del mercado" },
    ],
  },
  {
    id: "distancia",
    pregunta: "Cuantos km recorres en un dia tipico?",
    sub: "Estima tu recorrido promedio diario",
    opciones: [
      { valor: "corto", label: "Menos de 30 km", desc: "Viajes cortos dentro de la ciudad" },
      { valor: "medio", label: "30 a 80 km", desc: "Recorridos medianos cotidianos" },
      { valor: "largo", label: "80 a 150 km", desc: "Salgo bastante a diario" },
      { valor: "mucho", label: "Mas de 150 km", desc: "Necesito mucha autonomia" },
    ],
  },
  {
    id: "zona",
    pregunta: "En que zona circulas mas?",
    sub: "Donde usaras el vehiculo principalmente",
    opciones: [
      { valor: "ciudad", label: "Solo ciudad", desc: "Calles, barrios, trafico urbano" },
      { valor: "carretera", label: "Carretera / interurbano", desc: "Rutas entre ciudades o zonas" },
      { valor: "mixto", label: "Ambas por igual", desc: "Ciudad y carretera regularmente" },
    ],
  },
];

const VEHICULOS = [
  { id:"VH022", nombre:"Bicicleta A-5", cat:"Bicicleta electrica", precio:7300, auto:25, vel:25, link:"https://tuquantum.com/bicicleta-a-5", desc:"Ligera y silenciosa, perfecta para recorridos urbanos cortos. Bateria removible y puerto USB.", scores:{ uso:{personal:3,delivery:1,familia:0,carga:0}, pasajeros:{solo:3,dos:0,familia:0,carga:0}, presupuesto:{bajo:3,medio:2,alto:1,premium:0}, distancia:{corto:3,medio:1,largo:0,mucho:0}, zona:{ciudad:3,carretera:0,mixto:1} } },
  { id:"VH023", nombre:"Bicicleta ARA", cat:"Bicicleta electrica", precio:6800, auto:25, vel:25, link:"https://tuquantum.com/bicicleta-ara-premium", desc:"Bicicleta electrica con pantalla LCD, iluminacion LED e ideal para trayectos diarios en ciudad.", scores:{ uso:{personal:3,delivery:1,familia:0,carga:0}, pasajeros:{solo:3,dos:0,familia:0,carga:0}, presupuesto:{bajo:3,medio:2,alto:1,premium:0}, distancia:{corto:3,medio:1,largo:0,mucho:0}, zona:{ciudad:3,carretera:0,mixto:1} } },
  { id:"VH018", nombre:"Milano", cat:"Scooter", precio:17700, auto:60, vel:50, link:"https://tuquantum.com/milano-premium", desc:"Scooter elegante con baulera de 29L, transmision automatica y conectividad completa.", scores:{ uso:{personal:3,delivery:1,familia:0,carga:0}, pasajeros:{solo:3,dos:2,familia:0,carga:0}, presupuesto:{bajo:3,medio:2,alto:0,premium:0}, distancia:{corto:3,medio:2,largo:0,mucho:0}, zona:{ciudad:3,carretera:0,mixto:1} } },
  { id:"VH016", nombre:"Flashride", cat:"Scooter", precio:21900, auto:120, vel:70, link:"https://tuquantum.com/flashride", desc:"Scooter agil con 120 km de autonomia real. Disenio moderno y economico para la ciudad.", scores:{ uso:{personal:3,delivery:2,familia:0,carga:0}, pasajeros:{solo:3,dos:2,familia:0,carga:0}, presupuesto:{bajo:2,medio:3,alto:1,premium:0}, distancia:{corto:2,medio:3,largo:1,mucho:0}, zona:{ciudad:3,carretera:1,mixto:2} } },
  { id:"VH013", nombre:"TC", cat:"Motocicleta", precio:35400, auto:60, vel:65, link:"https://tuquantum.com/tc", desc:"Moto electrica con 3 modos de velocidad y bateria litio removible. Comoda para dos personas.", scores:{ uso:{personal:3,delivery:2,familia:0,carga:0}, pasajeros:{solo:2,dos:3,familia:0,carga:0}, presupuesto:{bajo:1,medio:3,alto:1,premium:0}, distancia:{corto:3,medio:2,largo:0,mucho:0}, zona:{ciudad:3,carretera:1,mixto:2} } },
  { id:"VH012", nombre:"TS Street Hunter", cat:"Motocicleta", precio:44700, auto:75, vel:75, link:"https://tuquantum.com/ts-street-hunter", desc:"Moto deportiva urbana con 3 modos de velocidad, panel digital y alarma antirrobo.", scores:{ uso:{personal:3,delivery:2,familia:0,carga:0}, pasajeros:{solo:2,dos:3,familia:0,carga:0}, presupuesto:{bajo:0,medio:3,alto:2,premium:0}, distancia:{corto:2,medio:3,largo:1,mucho:0}, zona:{ciudad:3,carretera:1,mixto:2} } },
  { id:"VH010", nombre:"TS Street Hunter PRO", cat:"Motocicleta", precio:49400, auto:150, vel:90, link:"https://tuquantum.com/ts-street-hunter-pro-premium", desc:"La moto mas potente de Quantum. 150 km de autonomia, bateria removible y frenos CBS.", scores:{ uso:{personal:2,delivery:3,familia:0,carga:0}, pasajeros:{solo:3,dos:1,familia:0,carga:0}, presupuesto:{bajo:0,medio:2,alto:3,premium:0}, distancia:{corto:1,medio:2,largo:3,mucho:1}, zona:{ciudad:2,carretera:3,mixto:3} } },
  { id:"VH008", nombre:"Colibri", cat:"Trimoto electrica", precio:72500, auto:120, vel:55, link:"https://tuquantum.com/colibri-premium", desc:"Trimoto estable con reversa automatica, 3 asientos y camara retro. Perfecta para delivery y familia.", scores:{ uso:{personal:1,delivery:3,familia:3,carga:2}, pasajeros:{solo:1,dos:2,familia:3,carga:2}, presupuesto:{bajo:0,medio:3,alto:2,premium:0}, distancia:{corto:2,medio:3,largo:1,mucho:0}, zona:{ciudad:3,carretera:1,mixto:2} } },
  { id:"VH001", nombre:"E4 Montanero", cat:"Auto electrico", precio:75500, auto:100, vel:55, link:"https://tuquantum.com/e4-premium", desc:"Mini auto cerrado para 3 personas con pantalla tactil, camara retro y radar. Economico y practico.", scores:{ uso:{personal:3,delivery:1,familia:2,carga:1}, pasajeros:{solo:2,dos:3,familia:2,carga:0}, presupuesto:{bajo:0,medio:3,alto:2,premium:0}, distancia:{corto:2,medio:3,largo:1,mucho:0}, zona:{ciudad:3,carretera:1,mixto:2} } },
  { id:"VH002", nombre:"Nexus", cat:"Auto electrico", precio:127400, auto:205, vel:100, link:"https://tuquantum.com/nexus-premium", desc:"Auto familiar con 205 km de autonomia, Android Auto, Apple CarPlay y 2 pantallas tactiles.", scores:{ uso:{personal:3,delivery:0,familia:3,carga:0}, pasajeros:{solo:1,dos:2,familia:3,carga:0}, presupuesto:{bajo:0,medio:0,alto:3,premium:1}, distancia:{corto:1,medio:2,largo:3,mucho:2}, zona:{ciudad:2,carretera:3,mixto:3} } },
  { id:"VH003", nombre:"Nexus Plus", cat:"Auto electrico", precio:142100, auto:205, vel:120, link:"https://tuquantum.com/nexus-plus-premium", desc:"El auto familiar mas completo. Mayor potencia, pantalla flotante 9 pulgadas y conectividad total.", scores:{ uso:{personal:3,delivery:0,familia:3,carga:0}, pasajeros:{solo:1,dos:2,familia:3,carga:0}, presupuesto:{bajo:0,medio:0,alto:3,premium:2}, distancia:{corto:1,medio:2,largo:3,mucho:2}, zona:{ciudad:2,carretera:3,mixto:3} } },
  { id:"V004", nombre:"Kaiyi E-QUTE", cat:"Auto electrico premium", precio:205800, auto:300, vel:130, link:"https://tuquantum.com/kaiyi-e-qute", desc:"SUV electrico premium con 5 asientos, 300 km de autonomia y carga rapida en solo 46 minutos.", scores:{ uso:{personal:3,delivery:0,familia:3,carga:0}, pasajeros:{solo:1,dos:2,familia:3,carga:0}, presupuesto:{bajo:0,medio:0,alto:1,premium:3}, distancia:{corto:1,medio:2,largo:3,mucho:3}, zona:{ciudad:2,carretera:3,mixto:3} } },
  { id:"VH005", nombre:"ION", cat:"Camion electrico", precio:192100, auto:220, vel:72, link:"https://tuquantum.com/camion-ion", desc:"Camion electrico con 220 km de autonomia y 600 kg de carga. Version refrigerada disponible.", scores:{ uso:{personal:0,delivery:3,familia:0,carga:3}, pasajeros:{solo:2,dos:2,familia:0,carga:3}, presupuesto:{bajo:0,medio:0,alto:1,premium:3}, distancia:{corto:1,medio:3,largo:3,mucho:2}, zona:{ciudad:3,carretera:2,mixto:3} } },
  { id:"VH006", nombre:"ION Plus", cat:"Camion electrico", precio:223000, auto:170, vel:80, link:"https://tuquantum.com/camion-ion-plus", desc:"Camion con 1.400 kg de carga y carga rapida en 40 minutos. Version refrigerada y congeladora.", scores:{ uso:{personal:0,delivery:3,familia:0,carga:3}, pasajeros:{solo:0,dos:2,familia:0,carga:3}, presupuesto:{bajo:0,medio:0,alto:0,premium:3}, distancia:{corto:1,medio:3,largo:2,mucho:2}, zona:{ciudad:3,carretera:2,mixto:3} } },
  { id:"VH007", nombre:"ION Pro", cat:"Camion electrico", precio:264600, auto:280, vel:80, link:"https://tuquantum.com/camion-ion-pro", desc:"El camion mas potente. 2.000 kg de carga, 280 km de autonomia y carga rapida en 1 hora.", scores:{ uso:{personal:0,delivery:3,familia:0,carga:3}, pasajeros:{solo:0,dos:2,familia:0,carga:3}, presupuesto:{bajo:0,medio:0,alto:0,premium:3}, distancia:{corto:0,medio:2,largo:3,mucho:3}, zona:{ciudad:2,carretera:3,mixto:3} } },
];

type Respuestas = Record<string, string>;
type Vehiculo = typeof VEHICULOS[0] & { score?: number; pct?: number };

const COLORES = ["bg-q-verde", "bg-q-petroleo-claro", "bg-purple-600"];
const COLORES_TEXT = ["text-q-verde", "text-q-petroleo-claro", "text-purple-600"];
const MEDALLAS = ["Mejor match", "2do lugar", "3er lugar"];

function calcular(respuestas: Respuestas) {
  const total = PREGUNTAS.length * 3;
  return VEHICULOS.map(v => {
    let score = 0;
    PREGUNTAS.forEach(p => {
      const r = respuestas[p.id];
      const s = (v.scores as Record<string, Record<string, number>>)[p.id];
      if (r && s && s[r] !== undefined) score += s[r];
    });
    return { ...v, score, pct: Math.round((score / total) * 100) };
  }).sort((a, b) => (b.score ?? 0) - (a.score ?? 0)).slice(0, 3);
}

export default function QuizPage() {
  const [paso, setPaso] = useState(-1);
  const [respuestas, setRespuestas] = useState<Respuestas>({});
  const [animando, setAnimando] = useState(false);

  const elegir = (valor: string) => {
    if (animando) return;
    setAnimando(true);
    setTimeout(() => {
      setRespuestas(prev => ({ ...prev, [PREGUNTAS[paso].id]: valor }));
      setPaso(p => p + 1);
      setAnimando(false);
    }, 300);
  };

  const resetear = () => { setPaso(-1); setRespuestas({}); };

  const enResultados = paso >= PREGUNTAS.length;
  const resultados = enResultados ? calcular(respuestas) : [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-q-verde-suave via-white to-cyan-50">
      <header className="bg-q-petroleo text-white shadow-lg">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center gap-3">
          <div className="w-8 h-8 bg-q-verde rounded-full flex items-center justify-center font-bold text-sm">Q</div>
          <div>
            <h1 className="text-base font-bold leading-tight">Quantum Motors</h1>
            <p className="text-xs text-cyan-300">Encuentra tu vehiculo electrico ideal</p>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-8">

        {paso === -1 && (
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 text-center">
            <div className="text-6xl mb-4">⚡</div>
            <h2 className="text-2xl font-bold text-q-petroleo mb-2">Cual es tu vehiculo electrico ideal?</h2>
            <p className="text-gray-500 mb-6 leading-relaxed">Responde 5 preguntas rapidas y encontraremos el vehiculo perfecto para tu estilo de vida entre mas de 14 modelos de Quantum Motors.</p>
            <div className="flex flex-wrap gap-2 justify-center mb-8">
              {["2 minutos", "5 preguntas", "Resultado personalizado"].map(c => (
                <span key={c} className="text-xs px-3 py-1 rounded-full bg-q-verde-suave text-q-verde font-medium">{c}</span>
              ))}
            </div>
            <button onClick={() => setPaso(0)} className="w-full py-4 bg-q-verde text-white rounded-xl font-bold text-lg hover:bg-q-verde-hover transition shadow-md">
              Comenzar el quiz
            </button>
          </div>
        )}

        {paso >= 0 && !enResultados && (
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 sm:p-8">
            <div className="flex justify-between text-xs text-gray-400 mb-2">
              <span>Pregunta {paso + 1} de {PREGUNTAS.length}</span>
              <span>{Math.round((paso / PREGUNTAS.length) * 100)}% completado</span>
            </div>
            <div className="h-1.5 bg-gray-100 rounded-full mb-6 overflow-hidden">
              <div className="h-full bg-q-verde rounded-full transition-all duration-500"
                style={{ width: `${(paso / PREGUNTAS.length) * 100}%` }} />
            </div>
            <h2 className="text-xl font-bold text-q-petroleo mb-1">{PREGUNTAS[paso].pregunta}</h2>
            <p className="text-sm text-gray-400 mb-6">{PREGUNTAS[paso].sub}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {PREGUNTAS[paso].opciones.map(op => (
                <button key={op.valor} onClick={() => elegir(op.valor)} disabled={animando}
                  className="p-4 rounded-2xl border-2 border-gray-200 bg-white text-left hover:border-q-verde hover:bg-q-verde-suave transition-all disabled:opacity-50">
                  <p className="font-bold text-q-petroleo mb-1">{op.label}</p>
                  <p className="text-xs text-gray-400 leading-relaxed">{op.desc}</p>
                </button>
              ))}
            </div>
            {paso > 0 && (
              <button onClick={() => setPaso(p => p - 1)} className="mt-5 text-sm text-q-petroleo underline">
                Volver atras
              </button>
            )}
          </div>
        )}

        {enResultados && (
          <div>
            <div className="text-center mb-6">
              <div className="text-5xl mb-3">🎯</div>
              <h2 className="text-2xl font-bold text-q-petroleo mb-1">Encontramos tu match ideal</h2>
              <p className="text-sm text-gray-500">Basado en tus respuestas, estos son los vehiculos mas compatibles para vos</p>
            </div>

            {resultados.map((v, i) => (
              <div key={v.id} className={`bg-white rounded-2xl border-2 overflow-hidden mb-4 shadow-sm ${i === 0 ? "border-q-verde" : "border-gray-100"}`}>
                {i === 0 && <div className="bg-q-verde text-white text-xs font-bold px-4 py-2">Tu mejor match de Quantum Motors</div>}
                <div className="p-5">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <p className="font-bold text-q-petroleo text-lg">{v.nombre}</p>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${i === 0 ? "bg-q-verde-suave text-q-verde" : "bg-gray-100 text-gray-500"}`}>{v.cat}</span>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-400">Desde</p>
                      <p className="font-bold text-q-petroleo">Bs {v.precio.toLocaleString()}</p>
                    </div>
                  </div>

                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-400">Compatibilidad — {MEDALLAS[i]}</span>
                    <span className={`font-bold ${COLORES_TEXT[i]}`}>{v.pct}%</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden mb-4">
                    <div className={`h-full rounded-full ${COLORES[i]} transition-all duration-700`} style={{ width: `${v.pct}%` }} />
                  </div>

                  <p className="text-sm text-gray-500 mb-4 leading-relaxed">{v.desc}</p>

                  <div className="grid grid-cols-3 gap-2 mb-4">
                    {[["Autonomia", `${v.auto} km`], ["Vel. max", `${v.vel} km/h`], ["Emisiones", "Cero"]].map(([label, val]) => (
                      <div key={label} className="bg-gray-50 rounded-xl p-3 text-center">
                        <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">{label}</p>
                        <p className="text-sm font-bold text-q-petroleo">{val}</p>
                      </div>
                    ))}
                  </div>

                  <a href={v.link} target="_blank" rel="noopener noreferrer"
                    className={`block w-full py-3 rounded-xl text-sm font-bold text-center transition ${i === 0 ? "bg-q-verde text-white hover:bg-q-verde-hover" : "border-2 border-gray-200 text-q-petroleo hover:bg-gray-50"}`}>
                    {i === 0 ? "Ver este vehiculo" : "Ver informacion"}
                  </a>
                </div>
              </div>
            ))}

            <button onClick={resetear} className="w-full py-3 rounded-xl border-2 border-gray-200 text-gray-500 font-medium hover:bg-gray-50 transition text-sm mt-2">
              Hacer el quiz de nuevo
            </button>

            <div className="text-center mt-6">
              <Link href="/test-drive" className="text-sm text-q-verde underline font-medium">
                Agendar un test drive
              </Link>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}