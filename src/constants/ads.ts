/**
 * Anuncios nativos de AdMob en Inicio. Mientras no haya un bloque propio se usan los IDs de prueba de Google,
 * que muestran anuncios de ejemplo y no generan ingresos.
 */
const TEST_NATIVE_AD_UNIT_ID = 'ca-app-pub-3940256099942544/2247696110';
const PRODUCTION_NATIVE_AD_UNIT_ID: string | null = null;

export const NATIVE_AD_UNIT_ID = __DEV__ || !PRODUCTION_NATIVE_AD_UNIT_ID ? TEST_NATIVE_AD_UNIT_ID : PRODUCTION_NATIVE_AD_UNIT_ID;

/** Cada cuántas publicaciones se inserta una fila de anuncio. */
export const AD_EVERY_POSTS = 5;
/** Cada cuántas cuentas recomendadas se inserta una fila de anuncio. */
export const AD_EVERY_PROFILES = 4;
