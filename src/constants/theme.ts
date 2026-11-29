/**
 * Sistema de diseño de MiApp: colores (claro/oscuro), espaciado, radios y tipografía.
 * Todos los componentes deben consumir estos tokens en lugar de valores sueltos
 * para mantener una apariencia coherente.
 */

export const Colors = {
  light: {
    primary: '#2F7A68',
    primaryMuted: '#E7F1ED',
    onPrimary: '#FFFFFF',
    accent: '#A86F52',
    accentSurface: '#F6ECE5',
    background: '#F7F7F5',
    surface: '#FFFFFF',
    surfaceAlt: '#F0F0EC',
    text: '#1C1F1E',
    textSecondary: '#676E6A',
    border: '#E5E5E0',
    success: '#2F855A',
    successSurface: '#E5F2EA',
    warning: '#A86B12',
    warningSurface: '#FAF0DC',
    danger: '#C2410C',
    dangerSurface: '#FBEAE3',
    info: '#3B6EA8',
    infoSurface: '#E7EEF7',
    skeleton: '#ECECE7',
  },
  dark: {
    primary: '#7CC4B0',
    primaryMuted: '#1D2D28',
    onPrimary: '#0F1715',
    accent: '#D9A27F',
    accentSurface: '#2F241D',
    background: '#111312',
    surface: '#181B1A',
    surfaceAlt: '#202423',
    text: '#ECEFED',
    textSecondary: '#9AA19E',
    border: '#2A2F2D',
    success: '#7DD3A0',
    successSurface: '#16291F',
    warning: '#E3B261',
    warningSurface: '#2E2412',
    danger: '#F0957A',
    dangerSurface: '#33201A',
    info: '#8DB4E2',
    infoSurface: '#18222F',
    skeleton: '#262B29',
  },
} as const;

/** Sombra muy suave de las superficies elevadas (tarjetas, listas); en oscuro bastan los bordes. */
export const Elevation = {
  light: '0px 1px 2px rgba(20, 28, 24, 0.05)',
  dark: '0px 0px 0px rgba(0, 0, 0, 0)',
} as const;

export type ColorScheme = keyof typeof Colors;
export type ThemeColors = { [K in keyof typeof Colors.light]: string };
export type ThemeColor = keyof ThemeColors;

export const Spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,
} as const;

export const Radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  pill: 999,
} as const;

export const Typography = {
  display: { fontSize: 28, lineHeight: 34, fontWeight: '700', letterSpacing: -0.4 },
  title: { fontSize: 20, lineHeight: 26, fontWeight: '700', letterSpacing: -0.2 },
  heading: { fontSize: 17, lineHeight: 24, fontWeight: '600' },
  body: { fontSize: 15, lineHeight: 22, fontWeight: '400' },
  bodyStrong: { fontSize: 15, lineHeight: 22, fontWeight: '600' },
  caption: { fontSize: 13, lineHeight: 18, fontWeight: '400' },
  label: { fontSize: 12, lineHeight: 16, fontWeight: '600', letterSpacing: 0.4 },
} as const;

export type TypographyVariant = keyof typeof Typography;

/** Ancho máximo del contenido para que se vea bien en tablets y pantallas plegables. */
export const MaxContentWidth = 640;

/** Espacio inferior reservado para que la barra de pestañas no tape el contenido. */
export const BottomTabInset = 96;
