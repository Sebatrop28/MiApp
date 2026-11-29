import mobileAds, { AdsConsent } from 'react-native-google-mobile-ads';

export const adsSupported = true;

/**
 * Pide el consentimiento de anuncios (solo se muestra donde la ley lo exige, p. ej. la UE)
 * e inicia el SDK. Devuelve `true` si ya se pueden pedir anuncios.
 */
export async function initAds(): Promise<boolean> {
  let canRequestAds = false;
  try {
    ({ canRequestAds } = await AdsConsent.gatherConsent());
  } catch {
    // Sin conexión o formulario no configurado: se usa el último consentimiento guardado.
    ({ canRequestAds } = await AdsConsent.getConsentInfo());
  }
  if (!canRequestAds) return false;
  await mobileAds().initialize();
  return true;
}
