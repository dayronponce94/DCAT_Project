"use client";

import { useState, useEffect, useRef } from "react";
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
    ReferenceLine, ResponsiveContainer, Cell, LabelList
} from "recharts";
import Link from "next/link";
import { pdf } from '@react-pdf/renderer';
import { generarRecomendaciones } from '@/app/lib/recommendations';
import { PDFReportDocument } from '@/app/reports/PDFDocument';

interface FactorSHAP {
    caracteristica_binaria: string;
    caracteristica_traducida: string;
    impacto_shap: number;
    direccion: string;
}

interface FactorLIME {
    regla_lime: string;
    impacto_probabilidad: number;
    efecto: string;
}

interface XAIResponse {
    probabilidad_atencion_medica: number;
    probabilidad_riesgo_desamparo: number;
    analisis_explicable_xai: FactorSHAP[];
    analisis_lime: FactorLIME[];
    narrativa_clinica: string;
}

const ESCOLARIDAD_LABELS: Record<number, string> = {
    0: "NO ESPECIFICADA", 1: "NINGUNA", 2: "PREESCOLAR", 3: "PRIMARIA INCOMPLETA",
    4: "PRIMARIA COMPLETA", 5: "SECUNDARIA INCOMPLETA", 6: "SECUNDARIA COMPLETA",
    7: "PREPARATORIA INCOMPLETA", 8: "PREPARATORIA COMPLETA", 9: "PROFESIONAL", 10: "POSGRADO"
};

const DERECHOHABIENCIA_LABELS: Record<number, string> = {
    0: "NO ESPECIFICADA", 1: "NINGUNA", 2: "IMSS", 3: "ISSSTE", 4: "PEMEX",
    5: "SEDENA", 6: "SEMAR", 7: "SEGURO POPULAR", 8: "OTRA",
    9: "IMSS PROSPERA", 10: "IMSS OPORTUNIDADES", 11: "ISSFAM"
};

const ESTADO_CONYUGAL_LABELS: Record<number, string> = {
    0: "SE IGNORA", 1: "SOLTERO", 2: "DIVORCIADO", 3: "VIUDO",
    4: "UNIÓN LIBRE", 5: "CASADO", 6: "SEPARADO", 8: "NO APLICA (<12 AÑOS)"
};

const ENTIDAD_LABELS: Record<number, string> = {
    1: "AGUASCALIENTES", 2: "BAJA CALIFORNIA", 3: "BAJA CALIFORNIA SUR", 4: "CAMPECHE",
    5: "COAHUILA", 6: "COLIMA", 7: "CHIAPAS", 8: "CHIHUAHUA", 9: "CIUDAD DE MÉXICO",
    10: "DURANGO", 11: "GUANAJUATO", 12: "GUERRERO", 13: "HIDALGO", 14: "JALISCO",
    15: "MÉXICO", 16: "MICHOACÁN", 17: "MORELOS", 18: "NAYARIT", 19: "NUEVO LEÓN",
    20: "OAXACA", 21: "PUEBLA", 22: "QUERÉTARO", 23: "QUINTANA ROO", 24: "SAN LUIS POTOSÍ",
    25: "SINALOA", 26: "SONORA", 27: "TABASCO", 28: "TAMAULIPAS", 29: "TLAXCALA",
    30: "VERACRUZ", 31: "YUCATÁN", 32: "ZACATECAS", 33: "EE.UU."
};

function ChartContainer({ children, height = 208 }: { children: React.ReactNode; height?: number }) {
    const containerRef = useRef<HTMLDivElement>(null);
    const [width, setWidth] = useState<number>(0);

    useEffect(() => {
        const el = containerRef.current;
        if (!el) return;

        const observer = new ResizeObserver((entries) => {
            const rect = entries[0]?.contentRect;
            if (rect && rect.width > 0) {
                setWidth(Math.floor(rect.width));
            }
        });

        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <div ref={containerRef} style={{ height }} className="w-full min-w-0 overflow-hidden">
            {width > 0 && (
                <ResponsiveContainer width={width} height={height}>
                    {children as React.ReactElement}
                </ResponsiveContainer>
            )}
        </div>
    );
}

export default function Home() {
    const [formData, setFormData] = useState({
        EDAD: 18,
        ESTADO_CONYUGAL: 1,
        ESCOLARIDAD: 1,
        DERECHOHABIENCIA: 0,
        ENTIDAD_OCURRENCIA: 1,
    });

    const [result, setResult] = useState<XAIResponse | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [showTechnicalDetails, setShowTechnicalDetails] = useState(true);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: parseInt(value) || 0 }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            const response = await fetch("http://127.0.0.1:8000/api/v1/predict-explain", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });
            if (!response.ok) throw new Error("Error en el motor analítico.");
            const jsonRes = await response.json();
            if (jsonRes.success) {
                setResult(jsonRes.data);
                setShowTechnicalDetails(true);
            }
        } catch (err: any) {
            setError(err.message || "Error de conexión.");
        } finally {
            setLoading(false);
        }
    };

    const getRiskBadge = (prob: number) => {
        if (prob >= 0.5) {
            return {
                text: "Riesgo Alto de Desamparo",
                cardBg: "from-rose-50/90 to-red-50/60",
                gaugeCardBg: "from-white via-rose-50/40 to-rose-50/70",
                border: "border-rose-300",
                textCol: "text-rose-700",
                iconBg: "bg-rose-600",
                gaugeColor: "#e11d48"
            };
        }
        if (prob >= 0.2) {
            return {
                text: "Riesgo Moderado",
                cardBg: "from-amber-50/90 to-orange-50/60",
                gaugeCardBg: "from-white via-amber-50/40 to-amber-50/70",
                border: "border-amber-300",
                textCol: "text-amber-700",
                iconBg: "bg-amber-500",
                gaugeColor: "#d97706"
            };
        }
        return {
            text: "Riesgo Bajo de Desamparo",
            cardBg: "from-emerald-50/90 to-teal-50/60",
            gaugeCardBg: "from-white via-emerald-50/40 to-emerald-50/70",
            border: "border-emerald-300",
            textCol: "text-emerald-700",
            iconBg: "bg-emerald-600",
            gaugeColor: "#059669"
        };
    };


    const getLimeValue = (item?: FactorLIME): number => {
        if (!item) return 0;
        return (item.impacto_probabilidad ?? 0) * 100;
    };

    const handleExportPDF = async () => {
        if (!result) return;

        const factoresShap = result.analisis_explicable_xai.map((item) => ({
            caracteristica_traducida: item.caracteristica_traducida,
            caracteristica_binaria: item.caracteristica_binaria,
            impacto_shap: item.impacto_shap,
        }));

        const recomendaciones = generarRecomendaciones(
            result.probabilidad_riesgo_desamparo,
            factoresShap
        );

        const resultadoPredictivoAdaptado = {
            probabilidad_riesgo_desamparo: result.probabilidad_riesgo_desamparo,
            probabilidad_atencion_medica: result.probabilidad_atencion_medica,
            analisis_explicable_xai: result.analisis_explicable_xai,
            analisis_lime: result.analisis_lime,
            narrativa_clinica: result.narrativa_clinica,
        };

        const blob = await pdf(
            <PDFReportDocument
                datosPaciente={formData}
                resultadoPredictivo={resultadoPredictivoAdaptado}
                recomendaciones={recomendaciones}
            />
        ).toBlob();

        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `Ficha_Oficial_Riesgo_${Date.now()}.pdf`;
        link.click();
        URL.revokeObjectURL(url);
    };

    return (
        <main className="min-h-screen bg-linear-to-b from-[#e4ecfb] via-[#f4f7fc] to-[#ebf0fa] text-slate-800">
            <div className="max-w-7xl mx-auto px-5 md:px-8 py-6 space-y-5">

                {/* ENCABEZADO COMPACTO */}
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
                                Simulador Predictivo & Auditoría <span className="text-indigo-600">(XAI)</span>
                            </h1>
                            <p className="text-xs md:text-sm text-slate-600 font-medium">
                                Sistema DSS - Salud Pública. Simulador de Riesgo de Desamparo Institucional y Auditoría de Explicabilidad
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2.5 self-start lg:self-auto">
                        {result && (
                            <button
                                type="button"
                                onClick={handleExportPDF}
                                className="inline-flex items-center gap-2 h-10 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs rounded-full shadow-sm transition-all cursor-pointer whitespace-nowrap"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                                Exportar Informe PDF
                            </button>
                        )}

                        <Link
                            href="/"
                            className="inline-flex items-center justify-center gap-2 h-10 px-4 text-xs font-semibold text-slate-700 bg-white/95 border border-slate-200/90 rounded-full hover:bg-indigo-50 hover:text-indigo-700 hover:border-indigo-200 transition-all shadow-xs whitespace-nowrap"
                        >
                            <svg className="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                            </svg>
                            Volver al Menú Principal
                        </Link>
                    </div>
                </header>

                {/* BARRA DE PARÁMETROS DEL PACIENTE (COMPACTA HORIZONTAL) */}
                <section className="bg-white/95 rounded-2xl border border-slate-200/90 shadow-[0_6px_24px_-6px_rgba(15,23,42,0.07)] p-4 md:p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                        <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-indigo-600" />
                            <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#111c44]">
                                Configuración del Perfil Sociodemográfico del Paciente
                            </h2>
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            Simulador Activo
                        </span>
                    </div>

                    <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5 items-end">
                        {/* EDAD */}
                        <div className="lg:col-span-2 bg-slate-50/80 border border-slate-200/80 rounded-xl px-3 py-2">
                            <div className="flex justify-between items-center mb-1">
                                <label className="text-[11px] font-bold text-slate-600">Edad</label>
                                <span className="text-xs font-extrabold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-md">
                                    {formData.EDAD} años
                                </span>
                            </div>
                            <input
                                type="range"
                                name="EDAD"
                                min="10"
                                max="50"
                                value={formData.EDAD}
                                onChange={handleChange}
                                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                            />
                        </div>

                        {/* ESCOLARIDAD */}
                        <div className="lg:col-span-2">
                            <label className="block text-[11px] font-bold text-slate-600 mb-1">Escolaridad</label>
                            <select
                                name="ESCOLARIDAD"
                                value={formData.ESCOLARIDAD}
                                onChange={handleChange}
                                className="w-full h-10 px-2.5 border border-slate-200 rounded-xl bg-slate-50/70 text-xs font-medium text-slate-800 outline-none focus:ring-2 focus:ring-indigo-500"
                            >
                                <option value="0">NO ESPECIFICADA</option>
                                <option value="1">NINGUNA</option>
                                <option value="2">PREESCOLAR</option>
                                <option value="3">PRIMARIA INCOMPLETA</option>
                                <option value="4">PRIMARIA COMPLETA</option>
                                <option value="5">SECUNDARIA INCOMPLETA</option>
                                <option value="6">SECUNDARIA COMPLETA</option>
                                <option value="7">BACHILLERATO O PREPARATORIA INCOMPLETA</option>
                                <option value="8">BACHILLERATO O PREPARATORIA COMPLETA</option>
                                <option value="9">PROFESIONAL</option>
                                <option value="10">POSGRADO</option>
                            </select>
                        </div>

                        {/* DERECHOHABIENCIA */}
                        <div className="lg:col-span-2">
                            <label className="block text-[11px] font-bold text-slate-600 mb-1">Derechohabiencia</label>
                            <select
                                name="DERECHOHABIENCIA"
                                value={formData.DERECHOHABIENCIA}
                                onChange={handleChange}
                                className="w-full h-10 px-2.5 border border-slate-200 rounded-xl bg-slate-50/70 text-xs font-medium text-slate-800 outline-none focus:ring-2 focus:ring-indigo-500"
                            >
                                <option value="0">NO ESPECIFICADA</option>
                                <option value="1">NINGUNA</option>
                                <option value="2">IMSS</option>
                                <option value="3">ISSSTE</option>
                                <option value="4">PEMEX</option>
                                <option value="5">SECRETARIA DE LA DEFENSA NACIONAL</option>
                                <option value="6">SECRETARIA DE MARINA</option>
                                <option value="7">SEGURO POPULAR</option>
                                <option value="8">OTRA</option>
                                <option value="9">IMSS PROSPERA</option>
                                <option value="10">IMSS OPORTUNIDADES</option>
                                <option value="11">ISSFAM</option>
                            </select>
                        </div>

                        {/* ESTADO CONYUGAL */}
                        <div className="lg:col-span-2">
                            <label className="block text-[11px] font-bold text-slate-600 mb-1">Estado Conyugal</label>
                            <select
                                name="ESTADO_CONYUGAL"
                                value={formData.ESTADO_CONYUGAL}
                                onChange={handleChange}
                                className="w-full h-10 px-2.5 border border-slate-200 rounded-xl bg-slate-50/70 text-xs font-medium text-slate-800 outline-none focus:ring-2 focus:ring-indigo-500"
                            >
                                <option value="0">SE IGNORA</option>
                                <option value="1">SOLTERO</option>
                                <option value="2">DIVORCIADO</option>
                                <option value="3">VIUDO</option>
                                <option value="4">UNION LIBRE</option>
                                <option value="5">CASADO</option>
                                <option value="6">SEPARADO</option>
                                <option value="8">NO APLICA A MENORES DE 12 AÑOS</option>
                            </select>
                        </div>

                        {/* ENTIDAD DE OCURRENCIA */}
                        <div className="lg:col-span-2">
                            <label className="block text-[11px] font-bold text-slate-600 mb-1">Entidad de Ocurrencia</label>
                            <select
                                name="ENTIDAD_OCURRENCIA"
                                value={formData.ENTIDAD_OCURRENCIA}
                                onChange={handleChange}
                                className="w-full h-10 px-2.5 border border-slate-200 rounded-xl bg-slate-50/70 text-xs font-medium text-slate-800 outline-none focus:ring-2 focus:ring-indigo-500"
                            >
                                <option value="1">AGUASCALIENTES</option>
                                <option value="2">BAJA CALIFORNIA</option>
                                <option value="3">BAJA CALIFORNIA SUR</option>
                                <option value="4">CAMPECHE</option>
                                <option value="7">CHIAPAS</option>
                                <option value="8">CHIHUAHUA</option>
                                <option value="9">CIUDAD DE MÉXICO</option>
                                <option value="5">COAHUILA</option>
                                <option value="6">COLIMA</option>
                                <option value="10">DURANGO</option>
                                <option value="33">ESTADOS UNIDOS DE NORTEAMÉRICA</option>
                                <option value="11">GUANAJUATO</option>
                                <option value="12">GUERRERO</option>
                                <option value="13">HIDALGO</option>
                                <option value="14">JALISCO</option>
                                <option value="16">MICHOACÁN</option>
                                <option value="17">MORELOS</option>
                                <option value="15">MÉXICO</option>
                                <option value="18">NAYARIT</option>
                                <option value="19">NUEVO LEÓN</option>
                                <option value="20">OAXACA</option>
                                <option value="21">PUEBLA</option>
                                <option value="22">QUERÉTARO</option>
                                <option value="23">QUINTANA ROO</option>
                                <option value="24">SAN LUIS POTOSÍ</option>
                                <option value="25">SINALOA</option>
                                <option value="26">SONORA</option>
                                <option value="27">TABASCO</option>
                                <option value="28">TAMAULIPAS</option>
                                <option value="29">TLAXCALA</option>
                                <option value="30">VERACRUZ</option>
                                <option value="31">YUCATÁN</option>
                                <option value="32">ZACATECAS</option>
                            </select>
                        </div>

                        {/* BOTÓN EVALUAR */}
                        <div className="lg:col-span-2">
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full h-10 px-4 bg-[#0d1530] hover:bg-indigo-700 text-white font-semibold text-xs rounded-xl transition-all disabled:bg-slate-400 shadow-sm cursor-pointer flex items-center justify-center gap-2"
                            >
                                {loading ? (
                                    <>
                                        <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                        Calculando...
                                    </>
                                ) : (
                                    "Evaluar Perfil XAI"
                                )}
                            </button>
                        </div>
                    </form>

                    {error && (
                        <div className="mt-3 p-2.5 bg-rose-50 text-rose-700 text-xs font-medium rounded-xl border border-rose-200">
                            {error}
                        </div>
                    )}
                </section>

                {/* ESTADO INICIAL VACÍO */}
                {!result ? (
                    <div className="bg-white/90 p-10 rounded-2xl border border-slate-200 text-center text-slate-500 shadow-sm">
                        <p className="text-sm font-medium text-slate-700">
                            Seleccione los parámetros sociodemográficos en la barra superior y presione <strong>Evaluar Perfil XAI</strong>.
                        </p>
                        <p className="text-xs text-slate-400 mt-1">
                            Se desplegará el diagnóstico probabilístico, la narrativa clínica y la auditoría SHAP / LIME.
                        </p>
                    </div>
                ) : (
                    <>
                        {/* FILA 1: RESUMEN EJECUTIVO COMPACTO (3 TARJETAS COMO EN LA IMAGEN) */}
                        {(() => {
                            const risk = getRiskBadge(result.probabilidad_riesgo_desamparo);
                            const probPct = result.probabilidad_riesgo_desamparo * 100;
                            const dashArray = 126;
                            const dashOffset = dashArray - (dashArray * Math.min(probPct, 100)) / 100;

                            return (
                                <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                                    {/* TARJETA 1: PERFIL DEL PACIENTE EVALUADO (4 cols) */}
                                    <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/90 shadow-xs p-4 flex items-center gap-3.5">
                                        <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0">
                                            <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                                            </svg>
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <div className="flex items-center justify-between gap-2">
                                                <h3 className="text-sm font-extrabold text-[#111c44]">Perfil del Paciente</h3>
                                                <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">
                                                    {ENTIDAD_LABELS[formData.ENTIDAD_OCURRENCIA] || "MÉXICO"}
                                                </span>
                                            </div>
                                            <p className="text-xs text-slate-700 font-semibold mt-1 truncate">
                                                Edad: <span className="text-slate-900">{formData.EDAD} años</span> · Esc: <span className="text-slate-900">{ESCOLARIDAD_LABELS[formData.ESCOLARIDAD]}</span>
                                            </p>
                                            <p className="text-[11px] text-slate-500 mt-0.5 truncate">
                                                DH: {DERECHOHABIENCIA_LABELS[formData.DERECHOHABIENCIA]} | {ESTADO_CONYUGAL_LABELS[formData.ESTADO_CONYUGAL]}
                                            </p>
                                        </div>
                                    </div>

                                    {/* TARJETA 2: CATEGORÍA DE RIESGO EPIDEMIOLÓGICO (5 cols) */}
                                    <div className={`lg:col-span-5 bg-linear-to-r ${risk.cardBg} rounded-2xl border ${risk.border} shadow-xs p-4 flex items-center gap-3.5`}>
                                        <div className={`w-12 h-12 rounded-2xl ${risk.iconBg} flex items-center justify-center shrink-0 shadow-sm`}>
                                            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <span className={`block text-[10px] font-extrabold uppercase tracking-wider ${risk.textCol}`}>
                                                Categoría de Riesgo Epidemiológico
                                            </span>
                                            <h3 className={`text-xl font-extrabold ${risk.textCol} leading-tight mt-0.5`}>
                                                {risk.text}
                                            </h3>
                                            <p className="text-[11px] text-slate-600 mt-0.5">
                                                Modelo: <strong>Random Forest (Class Weight Balanced)</strong>
                                            </p>
                                        </div>
                                    </div>

                                    {/* TARJETA 3: GAUGE DE PROBABILIDAD (3 cols) */}
                                    {/* TARJETA 3: GAUGE DE PROBABILIDAD (3 cols) */}
                                    <div className={`lg:col-span-3 bg-linear-to-br ${risk.gaugeCardBg} rounded-2xl border ${risk.border} shadow-xs p-4 flex items-center justify-between gap-3 transition-colors`}>
                                        <div className="relative w-24 h-14 shrink-0 flex items-end justify-center">
                                            <svg viewBox="0 0 100 55" className="w-full h-full overflow-visible">
                                                <path
                                                    d="M 10 50 A 40 40 0 0 1 90 50"
                                                    fill="none"
                                                    stroke="#e2e8f0"
                                                    strokeWidth="10"
                                                    strokeLinecap="round"
                                                />
                                                <path
                                                    d="M 10 50 A 40 40 0 0 1 90 50"
                                                    fill="none"
                                                    stroke={risk.gaugeColor}
                                                    strokeWidth="10"
                                                    strokeLinecap="round"
                                                    strokeDasharray={dashArray}
                                                    strokeDashoffset={dashOffset}
                                                />
                                            </svg>
                                        </div>

                                        <div className="text-right">
                                            <span className={`text-2xl font-extrabold ${risk.textCol} leading-none block`}>
                                                {probPct.toFixed(2)}%
                                            </span>
                                            <span className="block text-[11px] font-bold text-slate-600 mt-1">
                                                Prob. de Desamparo
                                            </span>
                                            <span className="block text-[10px] text-slate-500">
                                                Atención médica: {(result.probabilidad_atencion_medica * 100).toFixed(2)}%
                                            </span>
                                        </div>
                                    </div>

                                </section>
                            );
                        })()}

                        {/* FILA 2: CONTENEDOR PRINCIPAL DE AUDITORÍA TÉCNICA E INTERPRETACIÓN */}
                        <section className="bg-white/95 rounded-2xl border border-slate-200/90 shadow-[0_8px_28px_-8px_rgba(15,23,42,0.08)] overflow-hidden">
                            {/* Cabecera colapsable */}
                            <button
                                type="button"
                                onClick={() => setShowTechnicalDetails(!showTechnicalDetails)}
                                className="w-full px-5 py-3.5 bg-linear-to-r from-[#eef3fc] to-[#f8faff] border-b border-slate-200/80 flex items-center justify-between gap-3 cursor-pointer"
                            >
                                <div className="flex items-center gap-2.5">
                                    <div className="w-8 h-8 rounded-lg bg-blue-100/80 flex items-center justify-center">
                                        <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                                        </svg>
                                    </div>
                                    <span className="text-sm font-extrabold text-[#111c44] text-left">
                                        Auditoría Técnica y Fundamentación Matemática (SHAP Log-Odds & LIME)
                                    </span>
                                </div>

                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-600 text-white text-[11px] font-semibold shrink-0">
                                    Panel técnico {showTechnicalDetails ? "▲" : "▼"}
                                </span>
                            </button>

                            {showTechnicalDetails && (
                                <div className="p-5 grid grid-cols-1 lg:grid-cols-12 gap-5">

                                    {/* COLUMNA IZQUIERDA (5 cols): GRÁFICOS SHAP Y LIME APILADOS */}
                                    <div className="lg:col-span-5 space-y-4">
                                        {/* TARJETA 1: VALORES DE SHAP */}
                                        <div className="bg-white rounded-xl border border-slate-200/90 p-4 shadow-2xs">
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className="w-6 h-6 rounded-md bg-blue-50 flex items-center justify-center text-blue-600">
                                                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                                                        <path d="M5 9.2h3V19H5zM10.6 5h2.8v14h-2.8zm5.6 8H19v6h-2.8z" />
                                                    </svg>
                                                </span>
                                                <h4 className="text-xs font-extrabold text-[#111c44]">
                                                    Valores de SHAP - Impacto en la Predicción (Log-Odds)
                                                </h4>
                                            </div>
                                            <p className="text-[11px] text-slate-500 mb-3">
                                                Contribución marginal exacta a la salida del modelo.
                                            </p>

                                            <div className="h-52">
                                                {(() => {
                                                    const shapData = result.analisis_explicable_xai.map(item => {
                                                        const isEdad = item.caracteristica_traducida.toLowerCase().includes("edad");
                                                        return {
                                                            ...item,
                                                            caracteristica_traducida: isEdad ? `Edad: ${formData.EDAD} años` : item.caracteristica_traducida
                                                        };
                                                    });
                                                    const maxAbs = Math.max(...shapData.map(d => Math.abs(d.impacto_shap)), 0.05);
                                                    const limit = Number((maxAbs * 1.35).toFixed(2));

                                                    return (
                                                        <ChartContainer height={208}>
                                                            <BarChart
                                                                data={shapData}
                                                                layout="vertical"
                                                                margin={{ top: 5, right: 36, left: 4, bottom: 5 }}
                                                            >
                                                                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                                                                <XAxis
                                                                    type="number"
                                                                    domain={[-limit, limit]}
                                                                    tickCount={5}
                                                                    tickFormatter={(val: number) => val.toFixed(2)}
                                                                    tick={{ fontSize: 10, fill: "#64748b" }}
                                                                />
                                                                <YAxis
                                                                    dataKey="caracteristica_traducida"
                                                                    type="category"
                                                                    width={145}
                                                                    tick={{ fontSize: 10, fill: "#334155", fontWeight: 500 }}
                                                                />
                                                                <Tooltip
                                                                    formatter={(value: any) => [Number(value).toFixed(4), "Valor SHAP (Log-Odds)"]}
                                                                    contentStyle={{ borderRadius: "10px", fontSize: "11px" }}
                                                                />
                                                                <ReferenceLine x={0} stroke="#64748b" />
                                                                <Bar dataKey="impacto_shap" radius={[0, 4, 4, 0]} maxBarSize={18}>
                                                                    {shapData.map((entry, index) => (
                                                                        <Cell
                                                                            key={`cell-shap-${index}`}
                                                                            fill={entry.impacto_shap > 0 ? "#ef4444" : "#10b981"}
                                                                        />
                                                                    ))}
                                                                    <LabelList
                                                                        dataKey="impacto_shap"
                                                                        position="right"
                                                                        formatter={(val: any) => Number(val).toFixed(2)}
                                                                        style={{ fontSize: "9.5px", fontWeight: 700, fill: "#334155" }}
                                                                    />
                                                                </Bar>
                                                            </BarChart>
                                                        </ChartContainer>
                                                    );
                                                })()}

                                            </div>
                                        </div>

                                        {/* TARJETA 2: FACTORES CLAVE (LIME) */}
                                        <div className="bg-white rounded-xl border border-slate-200/90 p-4 shadow-2xs">
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className="w-6 h-6 rounded-md bg-indigo-50 flex items-center justify-center text-indigo-600">
                                                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
                                                    </svg>
                                                </span>
                                                <h4 className="text-xs font-extrabold text-[#111c44]">
                                                    Factores Clave (LIME - % Impacto)
                                                </h4>
                                            </div>
                                            <p className="text-[11px] text-slate-500 mb-3">
                                                Ponderación lineal local alrededor del perfil evaluado.
                                            </p>

                                            <div className="h-52">
                                                {(() => {
                                                    const limeData = result.analisis_explicable_xai.map((shapItem, i) => {
                                                        const limeMatch = result.analisis_lime?.[i];
                                                        const val = getLimeValue(limeMatch);
                                                        const isEdad = shapItem.caracteristica_traducida.toLowerCase().includes("edad");

                                                        return {
                                                            label: isEdad ? `Edad: ${formData.EDAD} años` : shapItem.caracteristica_traducida,
                                                            impacto_lime: val
                                                        };
                                                    });
                                                    const maxAbs = Math.max(...limeData.map(d => Math.abs(d.impacto_lime)), 2);
                                                    const limit = Math.ceil(maxAbs * 1.35);

                                                    return (
                                                        <ChartContainer height={208}>
                                                            <BarChart
                                                                data={limeData}
                                                                layout="vertical"
                                                                margin={{ top: 5, right: 40, left: 4, bottom: 5 }}
                                                            >
                                                                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                                                                <XAxis
                                                                    type="number"
                                                                    unit="%"
                                                                    domain={[-limit, limit]}
                                                                    tickCount={5}
                                                                    tickFormatter={(val: number) => val.toFixed(0)}
                                                                    tick={{ fontSize: 10, fill: "#64748b" }}
                                                                />
                                                                <YAxis
                                                                    dataKey="label"
                                                                    type="category"
                                                                    width={145}
                                                                    tick={{ fontSize: 10, fill: "#334155", fontWeight: 500 }}
                                                                />
                                                                <Tooltip
                                                                    formatter={(value: any) => [`${Number(value).toFixed(2)}%`, "Impacto LIME"]}
                                                                    contentStyle={{ borderRadius: "10px", fontSize: "11px" }}
                                                                />
                                                                <ReferenceLine x={0} stroke="#64748b" />
                                                                <Bar dataKey="impacto_lime" radius={[0, 4, 4, 0]} maxBarSize={18}>
                                                                    {limeData.map((entry, index) => (
                                                                        <Cell
                                                                            key={`cell-lime-${index}`}
                                                                            fill={entry.impacto_lime > 0 ? "#ef4444" : "#10b981"}
                                                                        />
                                                                    ))}
                                                                    <LabelList
                                                                        dataKey="impacto_lime"
                                                                        position="right"
                                                                        formatter={(val: any) => `${Number(val).toFixed(1)}%`}
                                                                        style={{ fontSize: "9.5px", fontWeight: 700, fill: "#334155" }}
                                                                    />
                                                                </Bar>
                                                            </BarChart>
                                                        </ChartContainer>
                                                    );
                                                })()}
                                            </div>
                                        </div>
                                    </div>

                                    {/* COLUMNA DERECHA (7 cols): NARRATIVA + RECOMENDACIONES + TABLA COMPARATIVA */}
                                    <div className="lg:col-span-7 space-y-4">
                                        {/* TARJETA 1: DIAGNÓSTICO E INTERPRETACIÓN CLÍNICA */}
                                        <div className="bg-linear-to-r from-[#eef3fc] to-[#f4f7fe] rounded-xl border border-blue-200/80 p-4">
                                            <div className="flex items-center justify-between gap-2 mb-1.5">
                                                <div className="flex items-center gap-2">
                                                    <span className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold">
                                                        i
                                                    </span>
                                                    <h4 className="text-xs font-extrabold text-[#111c44]">
                                                        Diagnóstico e Interpretación Clínica
                                                    </h4>
                                                </div>
                                                <span className="text-[10px] font-bold bg-white text-indigo-700 px-2.5 py-0.5 rounded-full border border-indigo-100">
                                                    Lenguaje Natural
                                                </span>
                                            </div>
                                            <p className="text-xs text-slate-700 leading-relaxed">
                                                {result.narrativa_clinica}
                                            </p>
                                        </div>

                                        {/* TARJETA 2: RECOMENDACIONES DE PRECISIÓN E INTERVENCIÓN */}
                                        <div className="bg-linear-to-r from-[#f3f0ff] to-[#f8f7ff] rounded-xl border border-violet-200/80 p-4">
                                            <div className="flex items-center gap-2 mb-3">
                                                <span className="w-6 h-6 rounded-lg bg-violet-100 text-violet-600 flex items-center justify-center">
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                    </svg>
                                                </span>
                                                <h4 className="text-xs font-extrabold text-[#111c44]">
                                                    Recomendaciones de Precisión e Intervención
                                                </h4>
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                                {/* Protocolo Clínico */}
                                                <div className="bg-white/95 p-3 rounded-lg border border-violet-100">
                                                    <h5 className="text-[10px] font-extrabold uppercase tracking-wider text-indigo-700 mb-1.5">
                                                        Protocolo Clínico Prioritario
                                                    </h5>
                                                    {(() => {
                                                        const recsClinicas = generarRecomendaciones(
                                                            result.probabilidad_riesgo_desamparo,
                                                            result.analisis_explicable_xai
                                                        ).filter(r => r.nivel === 'CLINICO');

                                                        return recsClinicas.length > 0 ? (
                                                            <ul className="text-[11px] text-slate-600 space-y-1.5 list-disc pl-3.5">
                                                                {recsClinicas.map((rec, idx) => (
                                                                    <li key={idx}>
                                                                        <strong className="text-slate-800">{rec.titulo}:</strong> {rec.descripcion}
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        ) : (
                                                            <p className="text-[11px] text-slate-400 italic">
                                                                Sin recomendaciones clínicas adicionales para este perfil.
                                                            </p>
                                                        );
                                                    })()}
                                                </div>

                                                {/* Política Pública */}
                                                <div className="bg-white/95 p-3 rounded-lg border border-violet-100">
                                                    <h5 className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-700 mb-1.5">
                                                        Política Pública y Protección Social
                                                    </h5>
                                                    {(() => {
                                                        const recsPoliticas = generarRecomendaciones(
                                                            result.probabilidad_riesgo_desamparo,
                                                            result.analisis_explicable_xai
                                                        ).filter(r => r.nivel === 'POLITICA_PUBLICA');

                                                        return recsPoliticas.length > 0 ? (
                                                            <ul className="text-[11px] text-slate-600 space-y-1.5 list-disc pl-3.5">
                                                                {recsPoliticas.map((rec, idx) => (
                                                                    <li key={idx}>
                                                                        <strong className="text-slate-800">{rec.titulo}:</strong> {rec.descripcion}
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        ) : (
                                                            <p className="text-[11px] text-slate-400 italic">
                                                                Sin recomendaciones de política pública adicionales.
                                                            </p>
                                                        );
                                                    })()}
                                                </div>
                                            </div>
                                        </div>

                                        {/* TARJETA 3: TABLA COMPARATIVA SHAP VS LIME */}
                                        <div className="bg-white rounded-xl border border-slate-200/90 p-4 shadow-2xs">
                                            <div className="flex items-center gap-2 mb-3">
                                                <span className="w-6 h-6 rounded-md bg-blue-50 text-blue-600 flex items-center justify-center">
                                                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                                                        <path d="M3 5v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2H5c-1.11 0-2 .9-2 2zm8 14H5v-4h6v4zm0-6H5V9h6v4zm8 6h-6v-4h6v4zm0-6h-6V9h6v4z" />
                                                    </svg>
                                                </span>
                                                <h4 className="text-xs font-extrabold text-[#111c44]">
                                                    Convergencia Inter-metodológica (SHAP vs. LIME)
                                                </h4>
                                            </div>

                                            <div className="overflow-x-auto rounded-lg border border-slate-200/80">
                                                <table className="w-full text-[11px] text-left border-collapse">
                                                    <thead>
                                                        <tr className="bg-[#eaf0fb] text-[#1e293b] font-bold border-b border-slate-200">
                                                            <th className="px-3 py-2">Variable</th>
                                                            <th className="px-3 py-2">SHAP</th>
                                                            <th className="px-3 py-2">Efecto SHAP</th>
                                                            <th className="px-3 py-2">LIME (%)</th>
                                                            <th className="px-3 py-2">Efecto LIME</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody className="divide-y divide-slate-100">
                                                        {result.analisis_explicable_xai.map((shapItem, i) => {
                                                            const limeMatch = result.analisis_lime?.[i];
                                                            const limeVal = getLimeValue(limeMatch);
                                                            const isEdad = shapItem.caracteristica_traducida.toLowerCase().includes("edad");
                                                            const nombreVariable = isEdad ? `Edad: ${formData.EDAD} años` : shapItem.caracteristica_traducida;

                                                            return (
                                                                <tr key={i} className="even:bg-[#f8fafd] hover:bg-indigo-50/40">
                                                                    <td className="px-3 py-2 font-semibold text-slate-800">
                                                                        {nombreVariable}
                                                                    </td>
                                                                    <td className="px-3 py-2 font-mono text-slate-600">
                                                                        {shapItem.impacto_shap > 0 ? `+${shapItem.impacto_shap.toFixed(4)}` : shapItem.impacto_shap.toFixed(4)}
                                                                    </td>
                                                                    <td className="px-3 py-2">
                                                                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${shapItem.impacto_shap > 0 ? 'bg-rose-50 text-rose-700 border border-rose-200' : 'bg-emerald-50 text-emerald-700 border border-emerald-200'}`}>
                                                                            {shapItem.impacto_shap > 0 ? 'Aumenta' : 'Disminuye'}
                                                                        </span>
                                                                    </td>
                                                                    <td className="px-3 py-2 font-mono text-slate-600">
                                                                        {limeMatch ? `${limeVal > 0 ? '+' : ''}${limeVal.toFixed(2)}%` : 'N/A'}
                                                                    </td>
                                                                    <td className="px-3 py-2">
                                                                        {limeMatch ? (
                                                                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${limeVal > 0 ? 'bg-rose-50 text-rose-700 border border-rose-200' : 'bg-emerald-50 text-emerald-700 border border-emerald-200'}`}>
                                                                                {limeVal > 0 ? 'Aumenta' : 'Disminuye'}
                                                                            </span>
                                                                        ) : (
                                                                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-400">
                                                                                Sin Datos
                                                                            </span>
                                                                        )}
                                                                    </td>
                                                                </tr>
                                                            );
                                                        })}
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    </div>

                                </div>
                            )}
                        </section>
                    </>
                )}

                {/* PIE DE PÁGINA */}
                <footer className="border-t border-slate-200 pt-5 pb-2 flex flex-col sm:flex-row justify-between items-center gap-3">
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-indigo-500 rounded-full" />
                        <p className="text-xs font-semibold text-slate-500">
                            PAXAI · Simulador Predictivo & Auditoría XAI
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



