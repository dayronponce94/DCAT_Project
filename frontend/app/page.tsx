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
      badge: "VISUALIZACIÓN & BI",
      href: "/observatory",
      iconBg: "bg-blue-50 border-blue-100 text-blue-600",
      badgeText: "text-blue-600",
      bottomBorder: "border-b-[3px] border-b-blue-500",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.9" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
        </svg>
      ),
    },
    {
      id: "simulator",
      title: "Simulador Predictivo & Auditoría XAI",
      description:
        "Evaluación individual de vulnerabilidad mediante Random Forest, acompañada de una narrativa clínica extendida (SHAP) y auditoría local de contraste (LIME).",
      status: "Operativo (100%)",
      badge: "INFERENCIA & XAI",
      href: "/simulator",
      iconBg: "bg-violet-50 border-violet-100 text-violet-600",
      badgeText: "text-violet-600",
      bottomBorder: "border-b-[3px] border-b-violet-600",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.9" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
    },
    {
      id: "metrics",
      title: "Evaluación y Desempeño Global",
      description:
        "Consola de métricas científicas del modelo Random Forest (ROC-AUC, Matriz de Confusión) y análisis de convergencia metodológica SHAP vs LIME.",
      status: "Operativo (100%)",
      badge: "VALIDACIÓN IA",
      href: "/metrics",
      iconBg: "bg-teal-50 border-teal-100 text-teal-600",
      badgeText: "text-teal-600",
      bottomBorder: "border-b-[3px] border-b-teal-500",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.9" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.9" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
        </svg>
      ),
    },
  ];

  return (
    <main className="min-h-screen bg-[#f4f7fc] text-slate-800">

      {/* ENCABEZADO */}
      <header className="relative overflow-hidden bg-linear-to-b from-[#e3ecfb] via-[#ebf1fc] to-[#f4f7fc] border-b border-slate-200/80">
        {/* Onda decorativa derecha */}
        <div className="pointer-events-none absolute -right-20 -bottom-24 w-130 h-65 rounded-full bg-linear-to-tr from-indigo-200/50 via-blue-200/40 to-purple-200/40 blur-2xl" />

        <div className="relative max-w-7xl mx-auto px-6 md:px-10 py-7 md:py-8">
          <div className="flex items-center gap-4 md:gap-5">
            {/* Ícono Institucional + Gráfica */}
            <div className="hidden sm:flex items-end gap-1.5 shrink-0">

              <div className="flex items-end gap-1 pb-0.5">
                <span className="w-1.5 h-5 rounded-t bg-blue-500" />
                <span className="w-1.5 h-8 rounded-t bg-indigo-500" />
                <span className="w-1.5 h-11 rounded-t bg-purple-400" />
              </div>
            </div>


            {/* Separador vertical */}
            <div className="hidden sm:block h-14 w-[1.5px] bg-slate-300/90 shrink-0" />

            {/* Título y Subtítulo */}
            <div>
              <h1 className="text-xl sm:text-2xl md:text-[28px] font-extrabold tracking-tight text-[#111c44] leading-tight">
                Plataforma de Auditoría e Inteligencia Artificial Explicable (PAXAI)
              </h1>
              <p className="text-xs sm:text-sm md:text-[15px] text-slate-600 mt-1.5 font-medium">
                Prevención y Diagnóstico del Riesgo de Desamparo Institucional en Mortalidad Materna en México
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 md:px-10 py-7 space-y-8">

        {/* TARJETAS KPI GENERALES */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">

          {/* KPI 1: REGISTROS ANALIZADOS */}
          <div className="bg-linear-to-r from-[#eef2ff] to-[#f6f8ff] rounded-2xl border border-indigo-200/80 border-l-4 border-l-indigo-600 p-5 shadow-[0_4px_16px_-4px_rgba(79,70,229,0.12)] flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-indigo-100/90 flex items-center justify-center shrink-0">
              <svg className="w-7 h-7 text-indigo-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
              </svg>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500">Registros Analizados</p>
              <p className="text-2xl md:text-[26px] font-extrabold text-[#111c44] tracking-tight leading-tight mt-0.5">
                22K+
              </p>
              <p className="text-xs font-medium text-slate-600 mt-0.5">Base SINAIS (2002–2022)</p>
            </div>
          </div>

          {/* KPI 2: RENDIMIENTO ROC-AUC */}
          <div className="bg-linear-to-r from-[#ecfdf5] to-[#f4fbf8] rounded-2xl border border-emerald-200/80 border-l-4 border-l-emerald-600 p-5 shadow-[0_4px_16px_-4px_rgba(5,150,105,0.12)] flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-emerald-100/90 flex items-center justify-center shrink-0">
              <svg className="w-7 h-7 text-emerald-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M5 13h3v6H5v-6zm5.5-4h3v10h-3V9zM16 5h3v14h-3V5zM4 11l5.5-5.5 3.5 3.5L18.5 3.5l1.4 1.4-6.9 6.9-3.5-3.5L5.4 12.4 4 11z" />
              </svg>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500">Rendimiento ROC-AUC</p>
              <p className="text-2xl md:text-[26px] font-extrabold text-emerald-700 tracking-tight leading-tight mt-0.5">
                0.7381
              </p>
              <p className="text-xs font-medium text-slate-600 mt-0.5">Random Forest Calibrado</p>
            </div>
          </div>

          {/* KPI 3: MOTOR EXPLICABLE PRINCIPAL */}
          <div className="bg-linear-to-r from-[#fff7ed] to-[#fffaf4] rounded-2xl border border-amber-200/80 border-l-4 border-l-amber-500 p-5 shadow-[0_4px_16px_-4px_rgba(217,119,6,0.12)] flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-amber-100/90 flex items-center justify-center shrink-0">
              <svg className="w-7 h-7 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <rect x="7" y="7" width="10" height="10" rx="1.5" strokeWidth="2.2" />
                <path strokeLinecap="round" strokeWidth="2.2" d="M9 4v3m6-3v3M9 17v3m6-3v3M4 9h3m-3 6h3m10-6h3m-3 6h3" />
              </svg>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500">Motor Explicable Principal</p>
              <p className="text-2xl md:text-[26px] font-extrabold text-amber-500 tracking-tight leading-tight mt-0.5">
                SHAP
              </p>
              <p className="text-xs font-medium text-slate-600 mt-0.5">Auditoría Axiomática</p>
            </div>
          </div>

        </section>

        {/* MÓDULOS DEL SISTEMA */}
        <section>
          {/* Título de sección con indicador vertical y línea horizontal */}
          <div className="flex items-center gap-3 mb-5">
            <span className="w-1.5 h-6 rounded-full bg-[#111c44]" />
            <h2 className="text-lg md:text-xl font-extrabold text-[#111c44] tracking-tight">
              Módulos del Sistema
            </h2>
            <div className="h-px bg-slate-200/90 flex-1 ml-2" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {modules.map((mod) => (
              <div
                key={mod.id}
                className={`bg-white rounded-2xl border border-slate-200/90 ${mod.bottomBorder} shadow-[0_6px_24px_-6px_rgba(15,23,42,0.08)] hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col p-6 group`}
              >
                {/* Fila superior: Ícono + Estado */}
                <div className="flex justify-between items-start mb-5">
                  <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center ${mod.iconBg}`}>
                    {mod.icon}
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/80">
                    <svg className="w-3.5 h-3.5 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {mod.status}
                  </span>
                </div>

                {/* Etiqueta y Título */}
                <div className="mb-2.5">
                  <span className={`block text-[11px] font-extrabold uppercase tracking-wider ${mod.badgeText}`}>
                    {mod.badge}
                  </span>

                  <h3 className="text-lg font-extrabold text-[#111c44] mt-1 leading-snug">
                    {mod.title}
                  </h3>
                </div>

                {/* Descripción */}
                <p className="text-sm text-slate-600 leading-relaxed mb-6 flex-1">
                  {mod.description}
                </p>

                {/* Botón */}
                <Link
                  href={mod.href}
                  className="inline-flex items-center justify-center gap-2.5 w-full py-3 px-4 bg-[#0d1530] hover:bg-indigo-700 text-white font-semibold text-sm rounded-xl transition-all duration-200 shadow-sm"
                >
                  Acceder al Módulo
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14m-7-7l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* PIE DE PÁGINA */}
        <footer className="border-t border-slate-200 pt-5 pb-2 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs text-slate-400">
            PAXAI · Plataforma de Auditoría e Inteligencia Artificial Explicable
          </p>
          <p className="text-xs text-slate-400">
            Proyecto Doctoral DCAT · Versión 1.0.0
          </p>
        </footer>

      </div>
    </main>
  );
}
