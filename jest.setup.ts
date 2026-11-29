import mockAsyncStorage from '@react-native-async-storage/async-storage/jest/async-storage-mock';

jest.mock('@react-native-async-storage/async-storage', () => mockAsyncStorage);

// Las notificaciones usan módulos nativos; en pruebas no hacen nada.
jest.mock('@/services/notifications', () => ({
  notificationsSupported: false,
  setForegroundFilter: () => {},
  ensureChannels: async () => {},
  getPermission: async () => 'denied',
  requestPermission: async () => 'denied',
  getExpoPushToken: async () => null,
  presentLocal: async () => {},
  subscribeToTaps: () => () => {},
}));

// Los anuncios usan módulos nativos; en pruebas no se piden.
jest.mock('@/services/ads', () => ({
  adsSupported: false,
  initAds: async () => false,
}));
jest.mock('react-native-google-mobile-ads', () => ({
  useNativeAd: () => ({ status: 'idle', nativeAd: null, error: null, retry: () => {}, destroy: () => {} }),
  NativeAdView: () => null,
  NativeAsset: () => null,
  NativeAssetType: {},
}));

// La fuente de iconos se carga de forma asíncrona; en pruebas se sustituye por un componente vacío.
jest.mock('expo-symbols', () => ({
  SymbolView: () => null,
}));
