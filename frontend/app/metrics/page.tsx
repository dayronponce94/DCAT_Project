"use client";

import Link from "next/link";
import { MdPregnantWoman } from "react-icons/md";

export default function MetricsPage() {
    // 1. Datos comparativos obtenidos del Test Set (N = 4,438)
    const comparisonData = [
        {
            metric: "Exactitud (Accuracy)",
            xgb: "88.94%",
            rf: "74.25%",
            winner: "xgb",
            note: "Engañoso por desbalance (91/9)",
        },
        {
            metric: "ROC-AUC Global",
            xgb: "0.7413",
            rf: "0.7381",
            winner: "xgb",
            note: "Capacidad de discriminación similar",
        },
        {
            metric: "PR-AUC (Clase 0 - Desamparo)",
            xgb: "0.2477",
            rf: "0.2466",
            winner: "xgb",
            note: "Evaluado en la clase minoritaria",
        },
        {
            metric: "Recall / Sensibilidad (Clase 0)",
            xgb: "21.57%",
            rf: "62.01%",
            winner: "rf",
            note: "RF detecta casi 3x más casos de riesgo",
        },
        {
            metric: "Precisión (Clase 0)",
            xgb: "33.98%",
            rf: "20.39%",
            winner: "xgb",
            note: "RF genera más alertas preventivas",
        },
        {
            metric: "F1-Score (Clase 0 - Desamparo)",
            xgb: "0.2639",
            rf: "0.3069",
            winner: "rf",
            note: "Métrica clave de balance clínico",
        },
        {
            metric: "Tiempo de Inferencia (Test)",
            xgb: "0.0217 s",
            rf: "0.1077 s",
            winner: "xgb",
            note: "Ambos sub-segundo en producción",
        },
    ];

    // 2. Matriz de confusión del modelo elegido para producción (Random Forest)
    const rfConfusionMatrix = {
        tn: {
            label: "Verdaderos Negativos (Desamparo Detectado)",
            tag: "TN",
            value: "253",
            color: "text-emerald-700",
            bg: "bg-gradient-to-br from-emerald-50/90 to-green-100/50 border-emerald-200/90",
        },
        fp: {
            label: "Falsos Positivos (Alerta Innecesaria)",
            tag: "FP",
            value: "988",
            color: "text-amber-600",
            bg: "bg-gradient-to-br from-amber-50/90 to-orange-100/50 border-amber-200/90",
        },
        fn: {
            label: "Falsos Negativos (Riesgo No Detectado)",
            tag: "FN",
            value: "155",
            color: "text-rose-600",
            bg: "bg-gradient-to-br from-rose-50/90 to-red-100/50 border-rose-200/90",
        },
        tp: {
            label: "Verdaderos Positivos (Atención Confirmada)",
            tag: "TP",
            value: "3,042",
            color: "text-indigo-700",
            bg: "bg-gradient-to-br from-indigo-50/90 to-blue-100/50 border-indigo-200/90",
        },
    };

    return (
        <main className="min-h-screen bg-linear-to-b from-[#e4ecfb] via-[#f4f7fc] to-[#ebf0fa] text-slate-800">
            <div className="max-w-7xl mx-auto px-5 md:px-8 py-6 space-y-6">

                {/* ENCABEZADO */}
                <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-1">
                    <div className="flex items-center gap-4">
                        <div className="hidden sm:flex items-end gap-1.5 shrink-0">
                            <div className="flex items-end gap-1 pb-0.5">
                                <span className="w-1.5 h-4 rounded-t bg-blue-500" />
                                <span className="w-1.5 h-7 rounded-t bg-indigo-500" />
                                <span className="w-1.5 h-9 rounded-t bg-purple-400" />
                            </div>
                        </div>

                        <div className="hidden sm:block h-11 w-[1.5px] bg-slate-300/90 shrink-0" />

                        <div>
                            <h1 className="text-xl md:text-2xl font-extrabold text-[#111c44] tracking-tight">
                                Evaluación y Desempeño Global
                            </h1>

                            <p className="text-xs md:text-sm text-slate-600 font-medium mt-0.5">
                                Evaluación y Comparativa de Modelos. Auditoría de rendimiento entre XGBoost Classifier y Random Forest Classifier sobre el Test Set (N = 4,438).
                            </p>
                        </div>
                    </div>

                    <Link
                        href="/"
                        className="inline-flex items-center justify-center gap-2 h-10 px-4 text-xs font-semibold text-slate-700 bg-white/95 border border-slate-200/90 rounded-full hover:bg-indigo-50 hover:text-indigo-700 hover:border-indigo-200 transition-all shadow-xs whitespace-nowrap self-start lg:self-auto"
                    >
                        <svg className="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        Volver al Menú Principal
                    </Link>
                </header>

                {/* BANNER DEL MODELO SELECCIONADO */}
                <section className="relative overflow-hidden bg-linear-to-r from-[#1e2761] via-[#2b3990] to-[#3d4ed8] text-white p-5 md:p-6 rounded-2xl shadow-[0_10px_28px_-6px_rgba(43,57,144,0.35)] border border-indigo-400/20 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
                    {/* Reflejo decorativo */}
                    <div className="pointer-events-none absolute -right-12 -top-16 w-72 h-72 rounded-full bg-white/10 blur-2xl" />

                    <div className="space-y-2 relative z-10">
                        <div className="flex flex-wrap items-center gap-3">
                            <span className="inline-flex items-center gap-1.5 bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 font-bold text-xs px-3 py-1 rounded-full">
                                <svg className="w-4 h-4 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                </svg>
                                Modelo Operacional en Producción
                            </span>
                            <span className="hidden sm:inline-block h-4 w-px bg-white/25" />
                            <span className="text-xs font-medium text-indigo-100">
                                Umbral Óptimo: <strong>0.50</strong>
                            </span>
                        </div>

                        <h2 className="text-lg md:text-xl font-extrabold tracking-tight text-white">
                            Random Forest Classifier (Balanced Subsample)
                        </h2>

                        <p className="text-xs text-indigo-100/90 max-w-3xl leading-relaxed">
                            Seleccionado para inferencia en tiempo real debido a su superioridad en la tasa de detección de desamparo sanitario (Recall = 62.01%), minimizando la omisión de pacientes en riesgo social extremo.
                        </p>
                    </div>

                    {/* Indicador destacado derecho */}
                    <div className="relative z-10 flex items-center gap-3.5 lg:border-l lg:border-white/20 lg:pl-6 shrink-0">
                        <div className="w-11 h-11 rounded-xl bg-amber-400/20 border border-amber-300/30 flex items-center justify-center">
                            <svg className="w-6 h-6 text-amber-300" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94.63 1.5 1.98 2.63 3.61 2.96V19H7v2h10v-2h-4v-3.1c1.63-.33 2.98-1.46 3.61-2.96C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2zM5 8V7h2v3.82C5.84 10.4 5 9.3 5 8zm14 0c0 1.3-.84 2.4-2 2.82V7h2v1z" />
                            </svg>
                        </div>
                        <div>
                            <span className="block text-xs font-semibold text-indigo-200">
                                Sensibilidad (Clase 0)
                            </span>
                            <span className="text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-none">
                                62.01%
                            </span>
                        </div>
                    </div>
                </section>

                {/* TABLA COMPARATIVA EXPERIMENTAL EN TEST SET */}
                <section className="bg-white/95 rounded-2xl border border-slate-200/90 shadow-[0_8px_28px_-8px_rgba(15,23,42,0.08)] p-5 md:p-6">
                    <div className="flex items-start gap-3 mb-4">
                        <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0">
                            <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M5 9.2h3V19H5zM10.6 5h2.8v14h-2.8zm5.6 8H19v6h-2.8z" />
                            </svg>
                        </div>
                        <div>
                            <h2 className="text-base font-extrabold text-[#111c44]">
                                Comparativa Experimental en Test Set
                            </h2>
                            <p className="text-xs text-slate-500 mt-0.5">
                                Métricas evaluadas tras la optimización del umbral de decisión en el conjunto de validación (N = 4,438).
                            </p>
                        </div>
                    </div>

                    <div className="overflow-x-auto rounded-xl border border-slate-200/80">
                        <table className="w-full text-xs md:text-sm text-left border-collapse">
                            <thead>
                                <tr className="bg-[#eaf0fb] text-[#1e293b] font-bold border-b border-slate-200">
                                    <th className="px-5 py-3.5">Métrica de Evaluación</th>
                                    <th className="px-5 py-3.5 text-center">XGBoost Classifier</th>
                                    <th className="px-5 py-3.5 text-center">Random Forest</th>
                                    <th className="px-5 py-3.5">Interpretación Clínica / Técnica</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {comparisonData.map((row, idx) => (
                                    <tr key={idx} className="even:bg-[#f8fafd] hover:bg-indigo-50/40 transition-colors">
                                        <td className="px-5 py-3 font-semibold text-slate-800">
                                            {row.metric}
                                        </td>
                                        <td className="px-5 py-3 text-center">
                                            <span className={`inline-block min-w-19 px-3 py-1 rounded-full text-xs font-bold tabular-nums ${row.winner === "xgb"
                                                ? "bg-blue-100/80 text-blue-700 border border-blue-200/80"
                                                : "text-slate-600"
                                                }`}>
                                                {row.xgb}
                                            </span>
                                        </td>
                                        <td className="px-5 py-3 text-center">
                                            <span className={`inline-block min-w-19 px-3 py-1 rounded-full text-xs font-bold tabular-nums ${row.winner === "rf"
                                                ? "bg-emerald-100/90 text-emerald-700 border border-emerald-200/80"
                                                : "text-slate-600"
                                                }`}>
                                                {row.rf}
                                            </span>
                                        </td>
                                        <td className="px-5 py-3 text-xs text-slate-600">
                                            {row.note}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* BLOQUE INFERIOR: MATRIZ DE CONFUSIÓN & PRUEBA DE MCNEMAR */}
                <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">

                    {/* IZQUIERDA (7 cols): MATRIZ DE CONFUSIÓN - RANDOM FOREST */}
                    <div className="lg:col-span-7 bg-white/95 rounded-2xl border border-slate-200/90 shadow-[0_8px_28px_-8px_rgba(15,23,42,0.08)] p-5 md:p-6 flex flex-col justify-between">
                        <div>
                            <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                                <div className="flex items-start gap-3">
                                    <div className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center shrink-0">
                                        <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h2 className="text-base font-extrabold text-[#111c44]">
                                            Matriz de Confusión (Random Forest)
                                        </h2>
                                        <p className="text-xs text-slate-500 mt-0.5">
                                            Rendimiento del modelo operacional en el conjunto de prueba (N = 4,438).
                                        </p>
                                    </div>
                                </div>

                                <span className="text-xs font-semibold bg-slate-100 text-slate-700 px-3 py-1 rounded-full border border-slate-200">
                                    Umbral: 0.50
                                </span>
                            </div>

                            {/* Cuadrícula 2x2 de Matriz */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-4">
                                {[rfConfusionMatrix.tn, rfConfusionMatrix.fp, rfConfusionMatrix.fn, rfConfusionMatrix.tp].map((cell, i) => (
                                    <div key={i} className={`p-4 rounded-xl border ${cell.bg} shadow-2xs`}>
                                        <div className="flex items-center justify-between gap-2 mb-1">
                                            <span className={`text-xs font-bold ${cell.color}`}>
                                                {cell.label}
                                            </span>
                                            <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-white/80 text-slate-600 border border-slate-200/70">
                                                {cell.tag}
                                            </span>
                                        </div>
                                        <span className={`text-2xl md:text-3xl font-extrabold tabular-nums tracking-tight ${cell.color}`}>
                                            {cell.value}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Nota inferior azulada */}
                        <div className="mt-4 p-3 rounded-xl bg-[#eef3fc] border border-blue-200/80 flex items-center gap-2.5 text-xs text-[#1e3a8a]">
                            <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[11px] font-bold shrink-0">
                                i
                            </span>
                            <p>
                                <strong>TN:</strong> Desamparo bien clasificado · <strong>FP:</strong> Alerta preventiva · <strong>FN:</strong> Desamparo no detectado · <strong>TP:</strong> Atención confirmada.
                            </p>
                        </div>
                    </div>

                    {/* DERECHA (5 cols): VALIDACIÓN ESTADÍSTICA - PRUEBA DE MCNEMAR */}
                    <div className="lg:col-span-5 bg-white/95 rounded-2xl border border-slate-200/90 shadow-[0_8px_28px_-8px_rgba(15,23,42,0.08)] p-5 md:p-6 flex flex-col justify-between">
                        <div>
                            <div className="flex items-start gap-3 mb-4">
                                <div className="w-9 h-9 rounded-xl bg-violet-50 border border-violet-100 flex items-center justify-center shrink-0">
                                    <svg className="w-5 h-5 text-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <div>
                                    <h2 className="text-base font-extrabold text-[#111c44]">
                                        Prueba de McNemar
                                    </h2>
                                    <p className="text-xs text-slate-500 mt-0.5">
                                        Validación de hipótesis estadística de significancia.
                                    </p>
                                </div>
                            </div>

                            {/* Lista de estadísticos estilo tabla limpia */}
                            <div className="rounded-xl border border-slate-200/80 divide-y divide-slate-100 overflow-hidden">
                                <div className="px-4 py-3 flex items-center justify-between bg-white">
                                    <span className="text-xs font-semibold text-slate-600">Solo XGBoost acertó (b)</span>
                                    <span className="text-sm font-extrabold text-[#111c44] tabular-nums">824 casos</span>
                                </div>
                                <div className="px-4 py-3 flex items-center justify-between bg-[#f8fafd]">
                                    <span className="text-xs font-semibold text-slate-600">Solo Random Forest acertó (c)</span>
                                    <span className="text-sm font-extrabold text-[#111c44] tabular-nums">172 casos</span>
                                </div>
                                <div className="px-4 py-3 flex items-center justify-between bg-white">
                                    <span className="text-xs font-semibold text-slate-600">Estadístico Chi-cuadrado (χ²)</span>
                                    <span className="text-sm font-extrabold text-indigo-600 font-mono tabular-nums">425.5030</span>
                                </div>
                                <div className="px-4 py-3 flex items-center justify-between bg-[#f8fafd]">
                                    <span className="text-xs font-semibold text-slate-600">p-valor obtenido</span>
                                    <span className="text-sm font-extrabold text-emerald-600 font-mono tabular-nums">1.5476e-94</span>
                                </div>
                            </div>
                        </div>

                        {/* Caja de conclusión verde con ícono de verificación */}
                        <div className="mt-4 p-3.5 rounded-xl bg-linear-to-r from-emerald-50 to-green-50/80 border border-emerald-200 flex items-start gap-3">
                            <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5">
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <div className="text-xs text-emerald-950 leading-relaxed">
                                <span className="font-extrabold block text-emerald-800 mb-0.5">
                                    Conclusión {"(p < 0.05)"}
                                </span>
                                Existe una diferencia estadísticamente significativa entre ambos modelos, respaldando la selección de Random Forest.
                            </div>
                        </div>
                    </div>

                </section>

                {/* PIE DE PÁGINA */}
                <footer className="border-t border-slate-200 pt-5 pb-2 flex flex-col sm:flex-row justify-between items-center gap-3">
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-indigo-500 rounded-full" />
                        <p className="text-xs font-semibold text-slate-500">
                            PAXAI · Evaluación y Desempeño Global
                        </p>
                    </div>

                    <p className="text-xs text-slate-400">
                        Proyecto Doctoral DCAT · Versión 1.0.0
                    </p>
                </footer>

            </div>
        </main>
    );
}

