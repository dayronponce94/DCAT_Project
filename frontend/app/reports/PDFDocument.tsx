import React from 'react';
import { Document, Page, Text, View, StyleSheet, Svg, Path, Rect, Circle, Line } from '@react-pdf/renderer';
import { Recomendacion } from "@/app/lib/recommendations";

const styles = StyleSheet.create({
    page: {
        paddingTop: 22,
        paddingBottom: 34,
        paddingHorizontal: 24,
        backgroundColor: '#F4F7FC',
        fontSize: 9,
        fontFamily: 'Helvetica',
    },
    /* ENCABEZADO SUPERIOR */
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 14,
        paddingBottom: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#DCE4F2',
    },
    brandIconGroup: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        marginRight: 10,
    },
    brandBox: {
        width: 32,
        height: 36,
        borderRadius: 8,
        backgroundColor: '#1E3A8A',
        alignItems: 'center',
        justifyContent: 'center',
    },
    brandBars: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        marginLeft: 4,
    },
    headerDivider: {
        width: 1.5,
        height: 34,
        backgroundColor: '#CBD5E1',
        marginRight: 12,
    },
    headerTitle: {
        fontSize: 15,
        fontWeight: 'bold',
        color: '#111C44',
    },
    headerSubtitle: {
        fontSize: 8.5,
        color: '#475569',
        marginTop: 2,
    },

    /* BANNER PRINCIPAL DE PROBABILIDAD + NIVEL DE RIESGO */
    summaryBanner: {
        flexDirection: 'row',
        borderRadius: 10,
        overflow: 'hidden',
        borderWidth: 1,
        marginBottom: 14,
    },
    summaryLeft: {
        width: '48%',
        backgroundColor: '#3B4CCA',
        paddingVertical: 12,
        paddingHorizontal: 14,
        flexDirection: 'row',
        alignItems: 'center',
    },
    shieldBadge: {
        width: 34,
        height: 34,
        borderRadius: 8,
        backgroundColor: '#4F61DF',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 10,
    },
    summaryLeftLabel: {
        fontSize: 7,
        fontWeight: 'bold',
        color: '#E0E7FF',
        textTransform: 'uppercase',
    },
    summaryLeftValue: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#FFFFFF',
        marginTop: 1,
    },
    summaryRight: {
        width: '52%',
        paddingVertical: 12,
        paddingHorizontal: 14,
        flexDirection: 'row',
        alignItems: 'center',
    },
    riskIconBox: {
        width: 32,
        height: 32,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 10,
    },
    riskLabelSmall: {
        fontSize: 7.5,
        fontWeight: 'bold',
        color: '#334155',
    },
    riskTitleText: {
        fontSize: 12.5,
        fontWeight: 'bold',
        marginTop: 2,
    },

    /* TARJETAS DE SECCIÓN (1, 2, 3) */
    sectionCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#DCE4F2',
        padding: 12,
        marginBottom: 12,
    },
    sectionHeaderRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 9,
    },
    stepCircle: {
        width: 17,
        height: 17,
        borderRadius: 8.5,
        backgroundColor: '#3730A3',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 7,
    },
    stepNumber: {
        color: '#FFFFFF',
        fontSize: 8.5,
        fontWeight: 'bold',
    },
    sectionTitle: {
        fontSize: 10.5,
        fontWeight: 'bold',
        color: '#111C44',
        marginRight: 8,
    },
    sectionLine: {
        flex: 1,
        height: 1,
        backgroundColor: '#E2E8F0',
    },

    /* SECCIÓN 1: DIAGNÓSTICO CLÍNICO */
    narrativeRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    clipboardCircle: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: '#EEF2FF',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    narrativeText: {
        flex: 1,
        fontSize: 8.3,
        color: '#1E293B',
        lineHeight: 1.4,
    },

    /* SECCIÓN 2: TABLA SHAP */
    table: {
        width: '100%',
        borderWidth: 1,
        borderColor: '#CBD5E1',
        borderRadius: 6,
        overflow: 'hidden',
    },
    tableHeader: {
        flexDirection: 'row',
        backgroundColor: '#1E2952',
        paddingVertical: 6,
        paddingHorizontal: 8,
    },
    thText: {
        fontWeight: 'bold',
        color: '#FFFFFF',
        fontSize: 8,
    },
    tableRow: {
        flexDirection: 'row',
        borderBottomWidth: 0.5,
        borderBottomColor: '#E2E8F0',
        paddingVertical: 5.5,
        paddingHorizontal: 8,
        alignItems: 'center',
    },
    tdText: {
        color: '#1E293B',
        fontSize: 8,
    },
    colVarNombre: { width: '34%', flexDirection: 'row', alignItems: 'center' },
    colValorObs: { width: '26%', textAlign: 'center' },
    colShapVal: { width: '16%', textAlign: 'center', fontWeight: 'bold' },
    colShapEffect: { width: '24%', alignItems: 'center' },
    varDot: {
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: '#DBEAFE',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 6,
    },
    badgeRed: {
        backgroundColor: '#FEE2E2',
        borderWidth: 0.6,
        borderColor: '#FCA5A5',
        color: '#991B1B',
        paddingHorizontal: 7,
        paddingVertical: 2,
        borderRadius: 8,
        fontSize: 7,
        fontWeight: 'bold',
    },
    badgeGreen: {
        backgroundColor: '#DCFCE7',
        borderWidth: 0.6,
        borderColor: '#86EFAC',
        color: '#166534',
        paddingHorizontal: 7,
        paddingVertical: 2,
        borderRadius: 8,
        fontSize: 7,
        fontWeight: 'bold',
    },

    /* SECCIÓN 3: RECOMENDACIONES */
    twoColumns: {
        flexDirection: 'row',
        gap: 10,
    },
    colClinico: {
        flex: 1,
        backgroundColor: '#F5F3FF',
        borderWidth: 1,
        borderColor: '#DDD6FE',
        borderRadius: 8,
        padding: 9,
        flexDirection: 'row',
        alignItems: 'flex-start',
    },
    colPolitica: {
        flex: 1,
        backgroundColor: '#F0FDF4',
        borderWidth: 1,
        borderColor: '#BBF7D0',
        borderRadius: 8,
        padding: 9,
        flexDirection: 'row',
        alignItems: 'flex-start',
    },
    recIconBox: {
        width: 24,
        height: 24,
        borderRadius: 6,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 8,
    },
    colTitleClinico: {
        fontSize: 8,
        fontWeight: 'bold',
        color: '#4338CA',
        marginBottom: 4,
        textTransform: 'uppercase',
    },
    colTitlePolitica: {
        fontSize: 8,
        fontWeight: 'bold',
        color: '#0F766E',
        marginBottom: 4,
        textTransform: 'uppercase',
    },
    listItem: {
        flexDirection: 'row',
        marginBottom: 3,
    },
    bullet: {
        width: 8,
        fontSize: 7.5,
        color: '#475569',
    },
    listText: {
        flex: 1,
        fontSize: 7.5,
        color: '#334155',
        lineHeight: 1.3,
    },

    /* PIE DE PÁGINA */
    footer: {
        position: 'absolute',
        bottom: 12,
        left: 24,
        right: 24,
        flexDirection: 'row',
        alignItems: 'center',
        borderTopWidth: 0.8,
        borderTopColor: '#CBD5E1',
        paddingTop: 6,
    },
    footerText: {
        fontSize: 7.2,
        color: '#475569',
        marginLeft: 6,
    },
});

interface Props {
    datosPaciente?: any;
    resultadoPredictivo: any;
    recomendaciones: Recomendacion[];
}

const getPdfRiskBadge = (prob: number) => {
    if (prob >= 0.5) {
        return {
            text: "Riesgo Alto de Desamparo",
            bg: "#FEF2F2",
            border: "#FECACA",
            iconBg: "#FEE2E2",
            accent: "#DC2626",
        };
    }
    if (prob >= 0.2) {
        return {
            text: "Riesgo Moderado de Desamparo",
            bg: "#FFFBEB",
            border: "#FDE68A",
            iconBg: "#FEF3C7",
            accent: "#D97706",
        };
    }
    return {
        text: "Riesgo Bajo de Desamparo",
        bg: "#ECFDF5",
        border: "#A7F3D0",
        iconBg: "#D1FAE5",
        accent: "#059669",
    };
};

const obtenerValorObservado = (shapItem: any, datosPaciente: any) => {
    const texto: string = shapItem.caracteristica_traducida || shapItem.caracteristica_binaria || '';

    if (texto.includes(':')) {
        const partes = texto.split(':');
        return {
            nombreLimpio: partes[0].trim(),
            valorObservado: partes[1].trim(),
        };
    }

    if (texto.toLowerCase().includes('edad')) {
        return {
            nombreLimpio: 'Edad',
            valorObservado: `${datosPaciente?.EDAD || datosPaciente?.edad || 18} años`,
        };
    }

    return {
        nombreLimpio: texto,
        valorObservado: 'Registrado',
    };
};

export const PDFReportDocument: React.FC<Props> = ({ datosPaciente, resultadoPredictivo, recomendaciones }) => {
    const recsClinicas = recomendaciones.filter(r => r.nivel === 'CLINICO');
    const recsPolitica = recomendaciones.filter(r => r.nivel === 'POLITICA_PUBLICA');
    const probDecimal = resultadoPredictivo?.probabilidad_riesgo_desamparo ?? 0;
    const probRiesgo = probDecimal * 100;
    const riskBadge = getPdfRiskBadge(probDecimal);

    return (
        <Document>
            <Page size="LETTER" style={styles.page}>
                {/* ENCABEZADO SUPERIOR */}
                <View style={styles.headerRow}>
                    <View style={styles.brandIconGroup}>
                        <View style={styles.brandBars}>
                            <View style={{ width: 3.5, height: 11, backgroundColor: '#3B82F6', borderTopLeftRadius: 2, borderTopRightRadius: 2, marginRight: 2 }} />
                            <View style={{ width: 3.5, height: 18, backgroundColor: '#6366F1', borderTopLeftRadius: 2, borderTopRightRadius: 2, marginRight: 2 }} />
                            <View style={{ width: 3.5, height: 25, backgroundColor: '#A855F7', borderTopLeftRadius: 2, borderTopRightRadius: 2 }} />
                        </View>
                    </View>

                    <View style={styles.headerDivider} />

                    <View style={{ flex: 1 }}>
                        <Text style={styles.headerTitle}>
                            Ficha Oficial de Evaluación de Riesgo y Explicabilidad (XAI)
                        </Text>
                        <Text style={styles.headerSubtitle}>
                            Sistema Predictivo DSS de Apoyo a la Decisión Clínica y de Política Pública
                        </Text>
                    </View>
                </View>

                {/* TARJETA DOBLE: PROBABILIDAD + NIVEL DE RIESGO */}
                <View style={[styles.summaryBanner, { borderColor: riskBadge.border }]}>
                    {/* Mitad Izquierda Azul */}
                    <View style={styles.summaryLeft}>
                        <View style={styles.shieldBadge}>
                            <Svg width="18" height="18" viewBox="0 0 24 24">
                                <Path
                                    fill="#FFFFFF"
                                    d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3zm-1.06 13.54L7.4 12l1.41-1.41 2.12 2.12 4.24-4.24 1.41 1.41-5.64 5.66z"
                                />
                            </Svg>
                        </View>
                        <View>
                            <Text style={styles.summaryLeftLabel}>
                                Probabilidad Estimada{'\n'}de Desamparo (Random Forest)
                            </Text>
                            <Text style={styles.summaryLeftValue}>
                                {probRiesgo.toFixed(1)}%
                            </Text>
                        </View>
                    </View>

                    {/* Mitad Derecha Dinámica */}
                    <View style={[styles.summaryRight, { backgroundColor: riskBadge.bg }]}>
                        <View style={[styles.riskIconBox, { backgroundColor: riskBadge.iconBg }]}>
                            <Svg width="18" height="18" viewBox="0 0 24 24">
                                <Path
                                    fill={riskBadge.accent}
                                    d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"
                                />
                            </Svg>
                        </View>
                        <View style={{ flex: 1 }}>
                            <Text style={styles.riskLabelSmall}>Nivel de Riesgo:</Text>
                            <Text style={[styles.riskTitleText, { color: riskBadge.accent }]}>
                                {riskBadge.text}
                            </Text>
                        </View>
                    </View>
                </View>

                {/* SECCIÓN 1: DIAGNÓSTICO E INTERPRETACIÓN CLÍNICA */}
                <View style={styles.sectionCard}>
                    <View style={styles.sectionHeaderRow}>
                        <View style={styles.stepCircle}>
                            <Text style={styles.stepNumber}>1</Text>
                        </View>
                        <Text style={styles.sectionTitle}>Diagnóstico e Interpretación Clínica</Text>
                        <View style={styles.sectionLine} />
                    </View>

                    <View style={styles.narrativeRow}>
                        <View style={styles.clipboardCircle}>
                            <Svg width="22" height="22" viewBox="0 0 24 24">
                                <Path
                                    fill="#2563EB"
                                    d="M19 3h-4.18C14.4 1.84 13.3 1 12 1s-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm2 11h-2v2h-2v-2H8v-2h2v-2h2v2h2v2z"
                                />
                            </Svg>
                        </View>
                        <Text style={styles.narrativeText}>
                            {resultadoPredictivo?.narrativa_clinica || "No hay narrativa clínica disponible para este expediente."}
                        </Text>
                    </View>
                </View>

                {/* SECCIÓN 2: ANÁLISIS DE EXPLICABILIDAD LOCAL (SHAP) */}
                <View style={styles.sectionCard}>
                    <View style={styles.sectionHeaderRow}>
                        <View style={styles.stepCircle}>
                            <Text style={styles.stepNumber}>2</Text>
                        </View>
                        <Text style={styles.sectionTitle}>Análisis de Explicabilidad Local (SHAP)</Text>
                        <View style={styles.sectionLine} />
                    </View>

                    <View style={styles.table}>
                        {/* Encabezados */}
                        <View style={styles.tableHeader}>
                            <Text style={[styles.thText, { width: '34%' }]}>Variable</Text>
                            <Text style={[styles.thText, styles.colValorObs]}>Valor Observado</Text>
                            <Text style={[styles.thText, styles.colShapVal]}>SHAP (Log-Odds)</Text>
                            <Text style={[styles.thText, { width: '24%', textAlign: 'center' }]}>Efecto (SHAP)</Text>
                        </View>

                        {/* Filas Dinámicas */}
                        {resultadoPredictivo?.analisis_explicable_xai?.map((shapItem: any, idx: number) => {
                            const { nombreLimpio, valorObservado } = obtenerValorObservado(shapItem, datosPaciente);
                            const shapAumenta = shapItem.impacto_shap > 0;
                            const isEven = idx % 2 === 1;

                            return (
                                <View
                                    key={idx}
                                    style={[
                                        styles.tableRow,
                                        { backgroundColor: isEven ? '#F8FAFC' : '#FFFFFF' },
                                    ]}
                                >
                                    <View style={styles.colVarNombre}>
                                        <View style={styles.varDot}>
                                            <Circle cx="6" cy="6" r="2.5" fill="#2563EB" />
                                        </View>
                                        <Text style={[styles.tdText, { fontWeight: 'bold' }]}>{nombreLimpio}</Text>
                                    </View>

                                    <Text style={[styles.tdText, styles.colValorObs]}>
                                        {valorObservado}
                                    </Text>

                                    <Text style={[styles.tdText, styles.colShapVal]}>
                                        {shapAumenta ? `+${shapItem.impacto_shap.toFixed(4)}` : shapItem.impacto_shap.toFixed(4)}
                                    </Text>

                                    <View style={styles.colShapEffect}>
                                        <Text style={shapAumenta ? styles.badgeRed : styles.badgeGreen}>
                                            {shapAumenta ? 'Aumenta Desamparo' : 'Disminuye Desamparo'}
                                        </Text>
                                    </View>
                                </View>
                            );
                        })}
                    </View>
                </View>

                {/* SECCIÓN 3: RECOMENDACIONES DE PRECISIÓN E INTERVENCIÓN */}
                <View style={styles.sectionCard}>
                    <View style={styles.sectionHeaderRow}>
                        <View style={styles.stepCircle}>
                            <Text style={styles.stepNumber}>3</Text>
                        </View>
                        <Text style={styles.sectionTitle}>Recomendaciones de Precisión e Intervención</Text>
                        <View style={styles.sectionLine} />
                    </View>

                    <View style={styles.twoColumns}>
                        {/* Protocolo Clínico */}
                        <View style={styles.colClinico}>
                            <View style={[styles.recIconBox, { backgroundColor: '#EDE9FE' }]}>
                                <Svg width="14" height="14" viewBox="0 0 24 24">
                                    <Path
                                        fill="#5B21B6"
                                        d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10h-4v4h-2v-4H7v-2h4V7h2v4h4v2z"
                                    />
                                </Svg>
                            </View>
                            <View style={{ flex: 1 }}>
                                <Text style={styles.colTitleClinico}>Protocolo Clínico Prioritario</Text>
                                {recsClinicas.length > 0 ? (
                                    recsClinicas.map((rec, i) => (
                                        <View key={i} style={styles.listItem}>
                                            <Text style={styles.bullet}>•</Text>
                                            <Text style={styles.listText}>
                                                <Text style={{ fontWeight: 'bold' }}>{rec.titulo}: </Text>
                                                {rec.descripcion}
                                            </Text>
                                        </View>
                                    ))
                                ) : (
                                    <Text style={styles.listText}>✓ Sin recomendaciones clínicas adicionales.</Text>
                                )}
                            </View>
                        </View>

                        {/* Política Pública */}
                        <View style={styles.colPolitica}>
                            <View style={[styles.recIconBox, { backgroundColor: '#DCFCE7' }]}>
                                <Svg width="14" height="14" viewBox="0 0 24 24">
                                    <Path
                                        fill="#0F766E"
                                        d="M12 2L2 7v2h20V7L12 2zm-7 9v7H3v2h18v-2h-2v-7h-2v7h-3v-7h-2v7H9v-7H7v7H5v-7H5z"
                                    />
                                </Svg>
                            </View>
                            <View style={{ flex: 1 }}>
                                <Text style={styles.colTitlePolitica}>Política Pública y Protección Social</Text>
                                {recsPolitica.length > 0 ? (
                                    recsPolitica.map((rec, i) => (
                                        <View key={i} style={styles.listItem}>
                                            <Text style={styles.bullet}>•</Text>
                                            <Text style={styles.listText}>
                                                <Text style={{ fontWeight: 'bold' }}>{rec.titulo}: </Text>
                                                {rec.descripcion}
                                            </Text>
                                        </View>
                                    ))
                                ) : (
                                    <Text style={styles.listText}>✓ Sin recomendaciones de política pública adicionales.</Text>
                                )}
                            </View>
                        </View>
                    </View>
                </View>

                {/* PIE DE PÁGINA */}
                <View style={styles.footer} fixed>
                    <Svg width="11" height="11" viewBox="0 0 24 24">
                        <Path
                            fill="#1E3A8A"
                            d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3zm-1.06 13.54L7.4 12l1.41-1.41 2.12 2.12 4.24-4.24 1.41 1.41-5.64 5.66z"
                        />
                    </Svg>
                    <Text style={styles.footerText}>
                        Ficha generada automáticamente por el Sistema PAXAI • Documento confidencial de uso clínico e institucional.
                    </Text>
                </View>
            </Page>
        </Document>
    );
};
