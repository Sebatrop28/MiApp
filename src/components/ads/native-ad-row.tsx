import { createElement, type ComponentType } from 'react';

import { useAds } from '@/context/ads-context';

let loaded: ComponentType | null | undefined;

/** Se carga bajo demanda: en Expo Go no existe el módulo nativo de AdMob y cargarlo al inicio cerraría la app. */
function getContent(): ComponentType | null {
  if (loaded === undefined) {
    try {
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      loaded = (require('./native-ad-content') as typeof import('./native-ad-content')).NativeAdContent;
    } catch {
      loaded = null;
    }
  }
  return loaded;
}

/**
 * Fila de anuncio nativo con forma de chat: icono, título, una línea de texto y la etiqueta «Anuncio».
 * Solo se pide cuando hay consentimiento y el SDK está listo.
 */
export function NativeAdRow() {
  const { showAds } = useAds();
  const content = showAds ? getContent() : null;
  return content ? createElement(content) : null;
}
