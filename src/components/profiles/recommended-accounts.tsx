import { useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';

import { Banner } from '@/components/feedback/banner';
import { ErrorState } from '@/components/feedback/error-state';
import { SkeletonList } from '@/components/feedback/skeleton';
import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Icon } from '@/components/ui/icon';
import { ThemedText } from '@/components/ui/themed-text';
import { Radius, Spacing } from '@/constants/theme';
import { useAsync } from '@/hooks/use-async';
import { useAppTheme } from '@/hooks/use-theme';
import { follow, getRecommendedProfiles, toProfilesErrorMessage, unfollow, type PublicProfile } from '@/services/profiles';
import { NativeAdRow } from '@/components/ads/native-ad-row';
import { AD_EVERY_PROFILES } from '@/constants/ads';
import { withAdSlots } from '@/utils/ads';

/** Perfiles al azar de otras personas de la app para seguirlas desde Inicio. */
export function RecommendedAccounts({ viewerUid, following }: { viewerUid: string; following: readonly string[] }) {
  // Se fija al cargar: al seguir a alguien sigue en la lista hasta pedir otras cuentas.
  const [exclude, setExclude] = useState(() => [viewerUid, ...following]);
  const load = useCallback(() => getRecommendedProfiles(exclude), [exclude]);
  const { status, data, error, reload } = useAsync(load);
  const [busyUid, setBusyUid] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const toggleFollow = async (uid: string) => {
    setActionError(null);
    setBusyUid(uid);
    try {
      await (following.includes(uid) ? unfollow(viewerUid, uid) : follow(viewerUid, uid));
    } catch (e) {
      setActionError(toProfilesErrorMessage(e));
    } finally {
      setBusyUid(null);
    }
  };

  if (status === 'loading') return <SkeletonList count={3} />;
  if (status === 'error') return <ErrorState title="No se pudieron cargar las cuentas" message={error ?? ''} onRetry={reload} />;

  const profiles = data ?? [];
  return (
    <View style={styles.list} testID="recommended-accounts">
      {actionError ? <Banner tone="error" message={actionError} onDismiss={() => setActionError(null)} /> : null}
      {profiles.length === 0 ? (
        <View style={styles.empty}>
          <Icon name="group" size={40} color="textSecondary" />
          <ThemedText color="textSecondary" style={styles.center}>
            Ya sigues a todas las cuentas que encontramos. Vuelve más tarde para ver nuevas.
          </ThemedText>
        </View>
      ) : (
        withAdSlots(profiles, AD_EVERY_PROFILES).map((slot) =>
          slot.type === 'ad' ? (
            <NativeAdRow key={slot.key} />
          ) : (
            <RecommendedRow
              key={slot.item.uid}
              profile={slot.item}
              isFollowing={following.includes(slot.item.uid)}
              busy={busyUid === slot.item.uid}
              onToggleFollow={() => void toggleFollow(slot.item.uid)}
            />
          ),
        )
      )}
      <Button
        label="Ver otras cuentas"
        icon="refresh"
        variant="secondary"
        onPress={() => setExclude([viewerUid, ...following])}
        testID="button-more-recommendations"
      />
    </View>
  );
}

function RecommendedRow({
  profile,
  isFollowing,
  busy,
  onToggleFollow,
}: {
  profile: PublicProfile;
  isFollowing: boolean;
  busy: boolean;
  onToggleFollow: () => void;
}) {
  const router = useRouter();
  const { colors } = useAppTheme();
  return (
    <Card style={styles.row} testID={`recommended-${profile.uid}`}>
      <Pressable
        onPress={() => router.push(`/profile/${profile.uid}`)}
        accessibilityRole="button"
        accessibilityLabel={`Ver perfil de ${profile.displayName}`}
        style={styles.identity}
        testID={`recommended-open-${profile.uid}`}>
        <Avatar uid={profile.uid} name={profile.displayName} version={profile.avatarUpdatedAt} size={48} />
        <View style={styles.texts}>
          <ThemedText variant="bodyStrong" numberOfLines={1}>
            {profile.displayName}
          </ThemedText>
          <ThemedText variant="caption" color="textSecondary" numberOfLines={1}>
            @{profile.username}
          </ThemedText>
          {profile.bio ? (
            <ThemedText variant="caption" color="textSecondary" numberOfLines={2}>
              {profile.bio}
            </ThemedText>
          ) : null}
        </View>
      </Pressable>
      <Pressable
        onPress={onToggleFollow}
        disabled={busy}
        accessibilityRole="button"
        accessibilityLabel={isFollowing ? `Dejar de seguir a ${profile.displayName}` : `Seguir a ${profile.displayName}`}
        accessibilityState={{ busy, selected: isFollowing }}
        hitSlop={8}
        testID={`button-follow-${profile.uid}`}
        style={[
          styles.follow,
          isFollowing
            ? { borderColor: colors.border, backgroundColor: colors.surface }
            : { borderColor: colors.primary, backgroundColor: colors.primary },
        ]}>
        {busy ? (
          <ActivityIndicator size="small" color={isFollowing ? colors.text : colors.onPrimary} />
        ) : (
          <ThemedText variant="caption" color={isFollowing ? 'text' : 'onPrimary'} style={styles.followLabel}>
            {isFollowing ? 'Siguiendo' : 'Seguir'}
          </ThemedText>
        )}
      </Pressable>
    </Card>
  );
}

const styles = StyleSheet.create({
  list: { gap: Spacing.md },
  row: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  identity: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  texts: { flex: 1, gap: Spacing.xxs },
  follow: {
    minWidth: 92,
    minHeight: 36,
    paddingHorizontal: Spacing.md,
    borderRadius: Radius.pill,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  followLabel: { fontWeight: '600' },
  empty: {
    alignItems: 'center',
    gap: Spacing.md,
    paddingVertical: Spacing.xxl,
  },
  center: { textAlign: 'center' },
});
