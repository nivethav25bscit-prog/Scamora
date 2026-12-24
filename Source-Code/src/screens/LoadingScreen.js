import React, { useEffect, useRef } from 'react';
import {
  ActivityIndicator,
  Animated,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { colors, shadows, spacing, typography } from '../theme/theme';

export default function LoadingScreen({
  message = 'Restoring your secure session...',
}) {
  const pulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1.07,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [pulse]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View
        style={styles.container}
        accessible
        accessibilityRole="progressbar"
        accessibilityLabel={message}
      >
        <Animated.View
          style={[styles.shieldOuter, { transform: [{ scale: pulse }] }]}
        >
          <View style={styles.shieldInner}>
            <Text style={styles.shieldIcon}>🛡️</Text>
          </View>
        </Animated.View>

        <Text style={styles.brand}>SCAMORA</Text>
        <ActivityIndicator
          size="large"
          color={colors.neonCyan}
          style={styles.spinner}
        />
        <Text style={styles.statusText}>{message}</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.midnightBlack,
  },
  container: {
    flex: 1,
    backgroundColor: colors.midnightBlack,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  shieldOuter: {
    width: 112,
    height: 112,
    borderRadius: 56,
    borderWidth: 1.5,
    borderColor: 'rgba(25, 217, 242, 0.45)',
    backgroundColor: 'rgba(8, 123, 194, 0.14)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
    ...shadows.cyanGlow,
  },
  shieldInner: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 2,
    borderColor: colors.emeraldGreen,
    backgroundColor: colors.deepNavy,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shieldIcon: {
    fontSize: 34,
  },
  brand: {
    color: colors.white,
    fontSize: typography.fontSize.xxl,
    fontWeight: typography.fontWeight.bold,
    letterSpacing: 5,
    marginBottom: spacing.lg,
  },
  spinner: {
    marginBottom: spacing.md,
  },
  statusText: {
    color: colors.skyBlue,
    fontSize: typography.fontSize.sm,
    letterSpacing: 0.4,
    textAlign: 'center',
  },
});
