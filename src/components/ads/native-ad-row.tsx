import { Image, StyleSheet, Text, View } from 'react-native';
import { NativeAdView, NativeAsset, NativeAssetType, useNativeAd } from 'react-native-google-mobile-ads';

import { NATIVE_AD_UNIT_ID } from '@/constants/ads';
import { Radius, Spacing, Typography } from '@/constants/theme';
import { useAds } from '@/context/ads-context';
import { useAppTheme } from '@/hooks/use-theme';

/**
 * Anuncio nativo con forma de fila de chat: icono, título, una línea de texto y la etiqueta «Anuncio».
 * Si no hay anuncio (sin consentimiento, sin conexión o sin inventario) no ocupa espacio.
 */
export function NativeAdRow() {
  const { showAds } = useAds();
  const { colors } = useAppTheme();
  const { nativeAd } = useNativeAd({ adUnitId: NATIVE_AD_UNIT_ID, autoLoad: showAds });

  if (!showAds || !nativeAd) return null;

  return (
    <NativeAdView
      nativeAd={nativeAd}
      style={[styles.row, { backgroundColor: colors.surface, borderColor: colors.border }]}
      testID="native-ad">
      {nativeAd.icon ? (
        <NativeAsset assetType={NativeAssetType.ICON}>
          <Image source={{ uri: nativeAd.icon.url }} style={[styles.icon, { backgroundColor: colors.surfaceAlt }]} />
        </NativeAsset>
      ) : null}
      <View style={styles.texts}>
        <View style={styles.titleRow}>
          <Text style={[styles.badge, { color: colors.textSecondary, borderColor: colors.border }]}>Anuncio</Text>
          <NativeAsset assetType={NativeAssetType.HEADLINE}>
            <Text style={[Typography.bodyStrong, styles.headline, { color: colors.text }]} numberOfLines={1}>
              {nativeAd.headline}
            </Text>
          </NativeAsset>
        </View>
        {nativeAd.body ? (
          <NativeAsset assetType={NativeAssetType.BODY}>
            <Text style={[Typography.caption, { color: colors.textSecondary }]} numberOfLines={1}>
              {nativeAd.body}
            </Text>
          </NativeAsset>
        ) : null}
      </View>
      {nativeAd.callToAction ? (
        <NativeAsset assetType={NativeAssetType.CALL_TO_ACTION}>
          <Text style={[Typography.caption, styles.cta, { color: colors.primary, backgroundColor: colors.primaryMuted }]} numberOfLines={1}>
            {nativeAd.callToAction}
          </Text>
        </NativeAsset>
      ) : null}
    </NativeAdView>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    paddingVertical: Spacing.md,
    paddingLeft: Spacing.lg,
    // Hueco a la derecha para el icono de AdChoices que añade el SDK.
    paddingRight: Spacing.xl,
    minHeight: 64,
    borderRadius: Radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
  },
  icon: { width: 40, height: 40, borderRadius: Radius.md },
  texts: { flex: 1, gap: Spacing.xxs },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs },
  headline: { flexShrink: 1 },
  badge: {
    ...Typography.label,
    fontSize: 10,
    lineHeight: 14,
    paddingHorizontal: Spacing.xs,
    borderRadius: Radius.sm,
    borderWidth: StyleSheet.hairlineWidth,
  },
  cta: {
    fontWeight: '600',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.pill,
    overflow: 'hidden',
    maxWidth: 110,
  },
});
