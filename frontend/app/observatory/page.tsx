"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, LabelList
} from "recharts";

interface SocioeconomicData {
    kpis: {
        total_casos: number;
        tasa_desamparo_global: number;
        cobertura_medica: number;
        grupo_edad_mayor_riesgo: string;
    };
    por_escolaridad: Array<{ nivel: string; riesgo_medio: number; total_pacientes: number }>;
    por_derechohabiencia: Array<{ institucion: string; porcentaje: number }>;
    por_estado_conyugal: Array<{ estado: string; casos: number; riesgo: number }>;
}

const COLOR_PALETTE = [
    "#1d63ed", "#059669", "#10b981", "#ea580c", "#d97706",
    "#2563eb", "#06b6d4", "#f97316", "#eab308", "#0284c7"
];

function ChartContainer({ children, className = "w-full h-80" }: { children: React.ReactNode; className?: string }) {
    const containerRef = useRef<HTMLDivElement>(null);
    const [size, setSize] = useState<{ width: number; height: number }>({ width: 0, height: 0 });

    useEffect(() => {
        const el = containerRef.current;
        if (!el) return;

        const observer = new ResizeObserver((entries) => {
            const rect = entries[0]?.contentRect;
            if (rect && rect.width > 0 && rect.height > 0) {
                setSize({
                    width: Math.floor(rect.width),
                    height: Math.floor(rect.height),
                });
            }
        });

        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <div ref={containerRef} className={`${className} min-w-0 overflow-hidden`}>
            {size.width > 0 && size.height > 0 && (
                <ResponsiveContainer width={size.width} height={size.height}>
                    {children as React.ReactElement}
                </ResponsiveContainer>
            )}
        </div>
    );
}

export default function ObservatoryPage() {
    const [data, setData] = useState<SocioeconomicData | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [filtroEntidad, setFiltroEntidad] = useState<string>("0");

    useEffect(() => {
        const fetchBIData = async () => {
            setLoading(true);
            setError(null);
            try {
                const res = await fetch(`http://127.0.0.1:8000/api/v1/socioeconomic-metrics?entidad=${filtroEntidad}`);
                if (!res.ok) {
                    throw new Error(`Error en el servidor: ${res.statusText}`);
                }
                const json = await res.json();
                if (json.success) {
                    setData(json.data);
                } else {
                    throw new Error("Respuesta no satisfactoria del servidor.");
                }
            } catch (err: any) {
                setError(err.message || "No se pudo conectar con el backend analítico.");
            } finally {
                setLoading(false);
            }
        };

        fetchBIData();
    }, [filtroEntidad]);

    return (
        <main className="min-h-screen bg-linear-to-b from-[#e8effc] via-[#f4f7fc] to-[#ebf0fa] text-slate-800">
            <div className="max-w-7xl mx-auto px-5 md:px-8 py-7 space-y-6">

                {/* ENCABEZADO */}
                <header className="flex flex-col xl:flex-row xl:items-center justify-between gap-5 pb-2">
                    {/* LADO IZQUIERDO: Icono + Separador + Textos */}
                    <div className="flex items-center gap-4">
                        <div className="hidden sm:flex items-end gap-1.5 shrink-0">
                            <div className="flex items-end gap-1 pb-0.5">
                                <span className="w-1.5 h-4 rounded-t bg-blue-500" />
                                <span className="w-1.5 h-7 rounded-t bg-indigo-500" />
                                <span className="w-1.5 h-9 rounded-t bg-purple-400" />
                            </div>
                        </div>

                        <div className="hidden sm:block h-11 w-[1.5px] bg-indigo-200/80" />

                        <div>
                            <h1 className="text-xl md:text-2xl font-extrabold text-[#111c44] tracking-tight">
                                Observatorio Geo-Socioeconómico
                            </h1>
                            <p className="text-xs md:text-sm text-slate-600 mt-0.5 font-medium">
                                Análisis Estadístico-Descriptivo del Riesgo de Desamparo Institucional en Mortalidad Materna
                            </p>
                        </div>
                    </div>

                    {/* LADO DERECHO: Controles estilo píldora */}
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                        <div className="relative min-w-53.75">
                            <svg className="w-4 h-4 text-indigo-600 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>

                            <select
                                aria-label="Filtrar por entidad"
                                value={filtroEntidad}
                                onChange={(e) => setFiltroEntidad(e.target.value)}
                                className="appearance-none w-full h-10 bg-white/95 border border-slate-200/90 rounded-full text-xs font-semibold text-slate-700 pl-9 pr-9 shadow-xs outline-none focus:ring-2 focus:ring-indigo-500 transition-all cursor-pointer"
                            >
                                <option value="0">Todas las Entidades</option>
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
                                <option value="11">GUANAJUATO</option>
                                <option value="12">GUERRERO</option>
                                <option value="13">HIDALGO</option>
                                <option value="14">JALISCO</option>
                                <option value="15">MÉXICO</option>
                                <option value="16">MICHOACÁN</option>
                                <option value="17">MORELOS</option>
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

                            <svg className="w-3.5 h-3.5 text-slate-500 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>

                        <Link
                            href="/"
                            className="inline-flex items-center justify-center gap-2 h-10 px-4 text-xs font-semibold text-slate-700 bg-white/95 border border-slate-200/90 rounded-full hover:bg-indigo-50 hover:text-indigo-700 hover:border-indigo-200 transition-all shadow-xs whitespace-nowrap"
                        >
                            <svg className="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                            </svg>
                            Volver al Módulo Principal
                        </Link>
                    </div>
                </header>

                {/* ESTADO DE CARGA */}
                {loading && (
                    <div className="bg-white/90 rounded-2xl border border-slate-200 shadow-sm p-16 flex flex-col items-center justify-center text-center">
                        <div className="w-12 h-12 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin mb-5" />
                        <h3 className="text-base font-bold text-slate-800">
                            Procesando información estadística
                        </h3>
                        <p className="text-sm text-slate-500 mt-2">
                            Procesando dataset y calculando métricas reales...
                        </p>
                    </div>
                )}

                {/* ESTADO DE ERROR */}
                {error && (
                    <div className="bg-white rounded-2xl border border-rose-300 shadow-sm overflow-hidden">
                        <div className="h-1.5 bg-rose-500" />
                        <div className="p-6 flex items-start gap-4">
                            <div className="w-11 h-11 rounded-xl bg-rose-50 flex items-center justify-center shrink-0">
                                <svg className="w-6 h-6 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="font-bold text-lg text-rose-700 mb-1">
                                    Error de Conexión o Procesamiento
                                </h3>
                                <p className="text-sm text-slate-600">{error}</p>
                            </div>
                        </div>
                    </div>
                )}

                {!loading && !error && data && (
                    <>
                        {/* TARJETAS KPI CON MARCOS DE COLORES */}
                        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                            {/* KPI 1: MUESTRA (AZUL) */}
                            <div className="bg-linear-to-b from-white to-blue-50/60 rounded-2xl border-[1.5px] border-blue-300 shadow-[0_6px_20px_-6px_rgba(37,99,235,0.18)] p-4 flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-blue-100/90 flex items-center justify-center shrink-0">
                                    <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-xs font-semibold text-slate-600">Muestra Analizada</p>
                                    <p className="text-2xl font-extrabold text-[#111c44] mt-0.5 tracking-tight">
                                        {data.kpis.total_casos.toLocaleString()}{" "}
                                        <span className="text-xs font-semibold text-slate-500">casos</span>
                                    </p>
                                </div>
                            </div>

                            {/* KPI 2: DESAMPARO (ROJO/ROSA) */}
                            <div className="bg-linear-to-b from-white to-rose-50/70 rounded-2xl border-[1.5px] border-rose-300 shadow-[0_6px_20px_-6px_rgba(225,29,72,0.18)] p-4 flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-rose-100/90 flex items-center justify-center shrink-0">
                                    <svg className="w-6 h-6 text-rose-600" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-xs font-semibold text-slate-600">Tasa de Desamparo Global</p>
                                    <p className="text-2xl font-extrabold text-rose-600 mt-0.5 tracking-tight">
                                        {data.kpis.tasa_desamparo_global}%
                                    </p>
                                </div>
                            </div>

                            {/* KPI 3: COBERTURA (VERDE) */}
                            <div className="bg-linear-to-b from-white to-emerald-50/70 rounded-2xl border-[1.5px] border-emerald-300 shadow-[0_6px_20px_-6px_rgba(5,150,105,0.18)] p-4 flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-emerald-100/90 flex items-center justify-center shrink-0">
                                    <svg className="w-6 h-6 text-emerald-600" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-xs font-semibold text-slate-600">Cobertura Médica Total</p>
                                    <p className="text-2xl font-extrabold text-emerald-600 mt-0.5 tracking-tight">
                                        {data.kpis.cobertura_medica}%
                                    </p>
                                </div>
                            </div>

                            {/* KPI 4: EDAD CRÍTICA (ÁMBAR/NARANJA) */}
                            <div className="bg-linear-to-b from-white to-amber-50/70 rounded-2xl border-[1.5px] border-amber-300 shadow-[0_6px_20px_-6px_rgba(217,119,6,0.18)] p-4 flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-amber-100/90 flex items-center justify-center shrink-0">
                                    <svg className="w-6 h-6 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-xs font-semibold text-slate-600">Rango Etario Crítico</p>
                                    <p className="text-2xl font-extrabold text-amber-500 mt-0.5 tracking-tight">
                                        {data.kpis.grupo_edad_mayor_riesgo}
                                    </p>
                                </div>
                            </div>
                        </section>

                        {/* SECCIÓN DE GRÁFICAS */}
                        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                            {/* GRÁFICO DE BARRAS: ESCOLARIDAD (7 columnas en desktop) */}
                            <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 shadow-[0_8px_28px_-8px_rgba(15,23,42,0.08)] p-6">
                                <div className="flex items-start gap-3 mb-4">
                                    <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0">
                                        <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M5 9.2h3V19H5zM10.6 5h2.8v14h-2.8zm5.6 8H19v6h-2.8z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h2 className="text-base font-bold text-[#111c44]">
                                            Tasa de Desamparo por Escolaridad (%)
                                        </h2>
                                        <p className="text-xs text-slate-500 mt-0.5">
                                            Proporción de mujeres sin asistencia médica según nivel educativo
                                        </p>
                                    </div>
                                </div>

                                <div className="h-80 w-full">
                                    <ChartContainer className="h-80 w-full">
                                        <BarChart
                                            data={data.por_escolaridad}
                                            margin={{ top: 22, right: 12, left: -16, bottom: 60 }}
                                        >
                                            <defs>
                                                <linearGradient id="blueBarGradient" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="0%" stopColor="#3b82f6" />
                                                    <stop offset="100%" stopColor="#1d4ed8" />
                                                </linearGradient>
                                            </defs>
                                            <CartesianGrid strokeDasharray="0" vertical={false} stroke="#eef2f7" />
                                            <XAxis
                                                dataKey="nivel"
                                                interval={0}
                                                angle={-35}
                                                textAnchor="end"
                                                tick={{ fontSize: 9.5, fill: "#334155", fontWeight: 600 }}
                                                axisLine={{ stroke: "#94a3b8" }}
                                                tickLine={false}
                                            />
                                            <YAxis
                                                unit="%"
                                                tick={{ fontSize: 11, fill: "#475569", fontWeight: 500 }}
                                                axisLine={false}
                                                tickLine={false}
                                            />
                                            <Tooltip
                                                cursor={{ fill: "#eff6ff" }}
                                                contentStyle={{
                                                    borderRadius: "12px",
                                                    border: "1px solid #dbeafe",
                                                    boxShadow: "0 8px 25px rgba(15,23,42,0.08)",
                                                    fontSize: "12px"
                                                }}
                                                formatter={(value: any) => [`${value}%`, "Riesgo de Desamparo"]}
                                            />
                                            <Bar
                                                dataKey="riesgo_medio"
                                                fill="url(#blueBarGradient)"
                                                radius={[4, 4, 0, 0]}
                                                maxBarSize={36}
                                            >
                                                <LabelList
                                                    dataKey="riesgo_medio"
                                                    position="top"
                                                    formatter={(val: any) => `${val}%`}
                                                    style={{ fill: "#1e293b", fontSize: "10px", fontWeight: 700 }}
                                                />
                                            </Bar>
                                        </BarChart>
                                    </ChartContainer>
                                </div>
                            </div>

                            {/* GRÁFICO DE DONA: DERECHOHABIENCIA (5 columnas en desktop) */}
                            <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 shadow-[0_8px_28px_-8px_rgba(15,23,42,0.08)] p-6 flex flex-col">
                                <div className="flex items-start gap-3 mb-3">
                                    <div className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center shrink-0">
                                        <svg className="w-5 h-5 text-indigo-600" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M11 2v20c-5.07-.5-9-4.79-9-10s3.93-9.5 9-10zm2.03 0v8.99H22c-.47-4.74-4.24-8.52-8.97-8.99zm0 11.01V22c4.74-.47 8.5-4.25 8.97-8.99h-8.97z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h2 className="text-base font-bold text-[#111c44]">
                                            Distribución Poblacional por Derechohabiencia
                                        </h2>
                                        <p className="text-xs text-slate-500 mt-0.5">
                                            Proporción (%) según afiliación a servicios de salud
                                        </p>
                                    </div>
                                </div>

                                <div className="flex-1 flex flex-col sm:flex-row items-center gap-3 my-auto min-w-0">
                                    {/* DONA CON TEXTO CENTRAL */}
                                    <div className="relative w-44 h-48 shrink-0">
                                        <ChartContainer className="w-full h-full">
                                            <PieChart>
                                                <Pie
                                                    data={data.por_derechohabiencia}
                                                    dataKey="porcentaje"
                                                    nameKey="institucion"
                                                    cx="50%"
                                                    cy="50%"
                                                    innerRadius={48}
                                                    outerRadius={74}
                                                    paddingAngle={2}
                                                >
                                                    {data.por_derechohabiencia.map((_, index) => (
                                                        <Cell
                                                            key={`cell-${index}`}
                                                            fill={COLOR_PALETTE[index % COLOR_PALETTE.length]}
                                                            stroke="#ffffff"
                                                            strokeWidth={2}
                                                        />
                                                    ))}
                                                </Pie>
                                                <Tooltip
                                                    formatter={(val: any, name: any) => [`${val}%`, `${name}`]}
                                                    contentStyle={{
                                                        borderRadius: "12px",
                                                        border: "1px solid #e2e8f0",
                                                        fontSize: "12px"
                                                    }}
                                                />
                                            </PieChart>
                                        </ChartContainer>

                                        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                                            <span className="text-base font-extrabold text-slate-800 leading-none">100%</span>
                                            <span className="text-[10px] font-medium text-slate-500 mt-1">Total</span>
                                        </div>
                                    </div>

                                    {/* LEYENDA PERSONALIZADA CON PORCENTAJES */}
                                    <div className="flex-1 min-w-0 w-full space-y-1.5">
                                        {data.por_derechohabiencia.map((item, idx) => (
                                            <div key={idx} className="flex items-center justify-between text-[10px] gap-2">
                                                <div className="flex items-center gap-1.5 min-w-0">
                                                    <span
                                                        className="w-2 h-2 rounded-full shrink-0"
                                                        style={{ backgroundColor: COLOR_PALETTE[idx % COLOR_PALETTE.length] }}
                                                    />
                                                    <span
                                                        title={item.institucion}
                                                        className="text-slate-700 font-medium truncate leading-tight"
                                                    >
                                                        {item.institucion}
                                                    </span>
                                                </div>
                                                <span className="font-bold text-slate-800 tabular-nums shrink-0">
                                                    {item.porcentaje}%
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                            </div>
                        </section>

                        {/* TABLA ANALÍTICA */}
                        <section className="bg-white rounded-2xl border border-slate-200/80 shadow-[0_8px_28px_-8px_rgba(15,23,42,0.08)] p-6">
                            <div className="flex items-start gap-3 mb-5">
                                <div className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center shrink-0">
                                    <svg className="w-5 h-5 text-indigo-600" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M3 5v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2H5c-1.11 0-2 .9-2 2zm8 14H5v-4h6v4zm0-6H5V9h6v4zm8 6h-6v-4h6v4zm0-6h-6V9h6v4z" />
                                    </svg>
                                </div>
                                <div>
                                    <h2 className="text-base font-bold text-[#111c44]">
                                        Diagnóstico Analítico por Estado Conyugal
                                    </h2>
                                    <p className="text-xs text-slate-500 mt-0.5">
                                        Indicadores clave de riesgo de desamparo según estado civil
                                    </p>
                                </div>
                            </div>

                            <div className="overflow-x-auto rounded-xl border border-slate-200/80">
                                <table className="w-full text-left text-xs md:text-sm border-collapse">
                                    <thead>
                                        <tr className="bg-[#eaf0fb] text-[#1e293b] font-bold border-b border-slate-200">
                                            <th className="px-5 py-3.5">Estado Conyugal</th>
                                            <th className="px-5 py-3.5">Total Muestral (N)</th>
                                            <th className="px-5 py-3.5">Proporción Poblacional</th>
                                            <th className="px-5 py-3.5">Índice de Desamparo (%)</th>
                                            <th className="px-5 py-3.5">Evaluación del Riesgo</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                        {data.por_estado_conyugal.map((row, idx) => {
                                            const prop = ((row.casos / data.kpis.total_casos) * 100).toFixed(1);

                                            return (
                                                <tr
                                                    key={idx}
                                                    className="even:bg-[#f8fafd] hover:bg-indigo-50/40 transition-colors"
                                                >
                                                    <td className="px-5 py-3 font-semibold text-slate-800 whitespace-nowrap">
                                                        {row.estado}
                                                    </td>
                                                    <td className="px-5 py-3 text-slate-700 tabular-nums">
                                                        {row.casos.toLocaleString()}
                                                    </td>
                                                    <td className="px-5 py-3 text-slate-700 tabular-nums">
                                                        {prop}%
                                                    </td>
                                                    <td className="px-5 py-3 font-bold text-slate-900 tabular-nums">
                                                        {row.riesgo}%
                                                    </td>
                                                    <td className="px-5 py-3">
                                                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${row.riesgo > 30
                                                            ? "bg-rose-50 text-rose-700 border-rose-200"
                                                            : row.riesgo > 15
                                                                ? "bg-amber-50 text-amber-700 border-amber-200"
                                                                : "bg-emerald-50 text-emerald-700 border-emerald-200"
                                                            }`}>
                                                            {row.riesgo > 30 ? (
                                                                <svg className="w-3.5 h-3.5 text-rose-600" fill="currentColor" viewBox="0 0 20 20">
                                                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                                                                </svg>
                                                            ) : row.riesgo > 15 ? (
                                                                <svg className="w-3.5 h-3.5 text-amber-600" fill="currentColor" viewBox="0 0 20 20">
                                                                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                                                </svg>
                                                            ) : (
                                                                <svg className="w-3.5 h-3.5 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                                                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                                                </svg>
                                                            )}
                                                            {row.riesgo > 30 ? "Alto Riesgo" : row.riesgo > 15 ? "Riesgo Moderado" : "Bajo Riesgo"}
                                                        </span>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        </section>
                    </>
                )}

                {/* PIE DE PÁGINA */}
                <footer className="border-t border-slate-200 pt-5 pb-2 flex flex-col sm:flex-row justify-between items-center gap-3">
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-indigo-500 rounded-full" />
                        <p className="text-xs font-semibold text-slate-500">
                            PAXAI · Observatorio Geo-Socioeconómico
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
