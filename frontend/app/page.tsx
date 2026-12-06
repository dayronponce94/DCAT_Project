
"use client";

import Link from "next/link";

export default function MainDashboard() {
  const modules = [
    {
      id: "observatory",
      title: "Observatorio Geo-Socioeconómico",
      description:
        "Visualización Global de la Tasa de Mortalidad Materna a Nivel Nacional mediante Filtros Interactivos de BI.",
      status: "Operativo (100%)",
      statusColor: "bg-emerald-100 text-emerald-800 border-emerald-300",
      icon: (
        <svg className="w-7 h-7 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
        </svg>
      ),
      href: "/observatory",
      badge: "Visualización & BI",
    },
    {
      id: "simulator",
      title: "Simulador Predictivo & Auditoría XAI",
      description:
        "Evaluación individual de vulnerabilidad mediante Random Forest, acompañada de una narrativa clínica axiomática (SHAP) y auditoría local de contraste (LIME).",
      status: "Operativo (100%)",
      statusColor: "bg-emerald-100 text-emerald-800 border-emerald-300",
      icon: (
        <svg className="w-7 h-7 text-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      href: "/simulator",
      badge: "Inferencia & XAI",
    },
    {
      id: "metrics",
      title: "Evaluación y Desempeño Global",
      description:
        "Consola de métricas científicas del modelo Random Forest (ROC-AUC, Matriz de Confusión) y análisis de convergencia metodológica SHAP vs LIME.",
      status: "Operativo (100%)",
      statusColor: "bg-emerald-100 text-emerald-800 border-emerald-300",
      icon: (
        <svg className="w-7 h-7 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
        </svg>
      ),
      href: "/metrics",
      badge: "Validación IA",
    },
  ];

  return (
    <main className="min-h-screen bg-[#f4f7fc] text-slate-800">

      {/* ENCABEZADO */}
      <header className="relative overflow-hidden bg-white border-b border-slate-200">
        <div className="absolute top-0 right-0 w-96 h-64 bg-linear-to-r from-indigo-100 to-violet-100/50 blur-3xl rounded-full pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 md:px-10 pt-8 pb-9">
          <div className="flex items-center gap-2 mb-4">
            <span className="inline-flex items-center gap-2 bg-linear-to-r from-indigo-50 to-violet-50 text-indigo-700 border border-indigo-100 px-3 py-1 rounded-full text-xs font-bold tracking-wide">
              <span className="w-2 h-2 bg-emerald-500 rounded-full" />
              SISTEMA OPERATIVO
            </span>
            <span className="text-xs text-slate-400 font-medium">
              Proyecto Doctoral DCAT · Versión 1.0.0
            </span>
          </div>

          <div className="flex items-start gap-4">
            <div className="hidden sm:flex w-14 h-14 shrink-0 rounded-2xl bg-linear-to-br from-indigo-600 to-violet-600 items-center justify-center shadow-lg shadow-indigo-200">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 3L4 7v5c0 5 3.5 8 8 9 4.5-1 8-4 8-9V7l-8-4z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4" />
              </svg>
            </div>

            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900">
                Plataforma de Auditoría e Inteligencia Artificial Explicable
                <span className="text-indigo-600"> (PAXAI)</span>
              </h1>
              <p className="text-sm md:text-base text-slate-500 mt-2 max-w-3xl leading-relaxed">
                Prevención y Diagnóstico del Riesgo de Desamparo Institucional en Mortalidad Materna en México
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 md:px-10 py-9 space-y-10">

        {/* INDICADORES GENERALES */}
        <section>
          <div className="flex items-center justify-between mb-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-indigo-600 mb-1">
                Resumen del sistema
              </p>
              <h2 className="text-xl font-bold text-slate-900">
                Indicadores generales
              </h2>
            </div>
            <span className="hidden sm:inline-flex text-xs text-slate-400">
              Base histórica de análisis
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">

            {/* REGISTROS */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-linear-to-r from-indigo-50 to-violet-50 flex items-center justify-center">
                  <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M4 5.5A1.5 1.5 0 015.5 4h13A1.5 1.5 0 0120 5.5v13a1.5 1.5 0 01-1.5 1.5h-13A1.5 1.5 0 014 18.5v-13zM8 8h8M8 12h8M8 16h5" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500">Registros analizados</p>
                  <p className="text-2xl font-extrabold text-indigo-700 tracking-tight">22K+</p>
                  <p className="text-xs text-slate-400">Base SINAIS (2002–2022)</p>
                </div>
              </div>
            </div>

            {/* ROC AUC */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-linear-to-r from-emerald-50 to-green-50 flex items-center justify-center">
                  <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M4 19V9m5 10V5m5 14v-7m5 7V3M2 19h20" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500">Rendimiento ROC-AUC</p>
                  <p className="text-2xl font-extrabold text-emerald-600 tracking-tight">0.7381</p>
                  <p className="text-xs text-slate-400">Random Forest Calibrado</p>
                </div>
              </div>
            </div>

            {/* SHAP */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-linear-to-r from-amber-50 to-orange-50 flex items-center justify-center">
                  <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 3v18m9-9H3m16.5-6.5l-15 15m15 0l-15-15" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500">Motor explicable principal</p>
                  <p className="text-2xl font-extrabold text-amber-600 tracking-tight">SHAP</p>
                  <p className="text-xs text-slate-400">Auditoría Axiomática</p>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* MÓDULOS */}
        <section>
          <div className="mb-5">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-indigo-600 mb-1">
              Navegación principal
            </p>
            <h2 className="text-xl font-bold text-slate-900">
              Módulos del sistema
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Seleccione un módulo para acceder a sus herramientas de análisis y evaluación.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

            {modules.map((mod) => (
              <div
                key={mod.id}
                className="relative overflow-hidden bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-indigo-200 transition-all duration-300 flex flex-col group"
              >
                {/* Franja decorativa */}
                <div className="h-1.5 w-full bg-linear-to-r from-indigo-500 via-violet-500 to-indigo-300" />

                <div className="p-6 flex flex-col flex-1">

                  <div className="flex justify-between items-start mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center group-hover:bg-indigo-100 transition-colors">
                      {mod.icon}
                    </div>

                    <span className={`text-[10px] md:text-xs font-bold px-3 py-1.5 rounded-full border ${mod.statusColor}`}>
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5" />
                      {mod.status}
                    </span>
                  </div>

                  <div className="mb-3">
                    <span className="text-[10px] font-extrabold text-indigo-600 uppercase tracking-[0.16em]">
                      {mod.badge}
                    </span>

                    <h3 className="text-lg font-bold text-slate-900 mt-2 leading-snug group-hover:text-indigo-700 transition-colors">
                      {mod.title}
                    </h3>
                  </div>

                  <p className="text-sm text-slate-500 leading-relaxed mb-7 flex-1">
                    {mod.description}
                  </p>

                  <Link
                    href={mod.href}
                    className="inline-flex items-center justify-center gap-3 w-full py-3 px-4 bg-slate-900 hover:bg-indigo-600 text-white font-semibold text-sm rounded-xl transition-all duration-200 shadow-sm hover:shadow-lg hover:shadow-indigo-200"
                  >
                    Acceder al módulo
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14m-7-7l7 7-7 7" />
                    </svg>
                  </Link>

                </div>
              </div>
            ))}

          </div>
        </section>

        {/* PIE */}
        <footer className="border-t border-slate-200 pt-5 pb-2 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs text-slate-400">
            PAXAI · Plataforma de Inteligencia Artificial Explicable
          </p>
          <p className="text-xs text-slate-400">
            Proyecto Doctoral DCAT · Versión 1.0.0
          </p>
        </footer>

      </div>
    </main>
  );
}
