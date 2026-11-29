import { createContext, useContext, useEffect, useMemo, useState, type PropsWithChildren } from 'react';

import { adsSupported, initAds } from '@/services/ads';

interface AdsContextValue {
  /** `true` cuando hay consentimiento, el SDK está listo y se deben mostrar anuncios. */
  showAds: boolean;
}

const AdsContext = createContext<AdsContextValue>({ showAds: false });

export function AdsProvider({ children }: PropsWithChildren) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!adsSupported) return;
    let active = true;
    initAds()
      .then((ok) => {
        if (active) setReady(ok);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const value = useMemo(() => ({ showAds: ready }), [ready]);
  return <AdsContext.Provider value={value}>{children}</AdsContext.Provider>;
}

export function useAds(): AdsContextValue {
  return useContext(AdsContext);
}
