export const adsSupported = true;

/**
 * Pide el consentimiento de anuncios (solo se muestra donde la ley lo exige, p. ej. la UE)
 * e inicia el SDK. Devuelve `true` si ya se pueden pedir anuncios.
 * El módulo se carga bajo demanda: en Expo Go no existe y cargarlo al inicio cerraría la app.
 */
export async function initAds(): Promise<boolean> {
  let ads: typeof import('react-native-google-mobile-ads');
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    ads = require('react-native-google-mobile-ads') as typeof import('react-native-google-mobile-ads');
  } catch {
    return false;
  }
  let canRequestAds = false;
  try {
    ({ canRequestAds } = await ads.AdsConsent.gatherConsent());
  } catch {
    // Sin conexión o formulario no configurado: se usa el último consentimiento guardado.
    ({ canRequestAds } = await ads.AdsConsent.getConsentInfo());
  }
  if (!canRequestAds) return false;
  await ads.default().initialize();
  return true;
}
