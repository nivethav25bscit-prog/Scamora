import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import ScamoraButton from '../components/ScamoraButton';
import ScamoraInput from '../components/ScamoraInput';
import { useAuth } from '../context/AuthContext';
import { borderRadius, colors, shadows, spacing, typography } from '../theme/theme';
import { validateLoginForm } from '../utils/validation';

export default function LoginScreen({ navigation }) {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState({});
  const [authError, setAuthError] = useState('');

  const handleLogin = async () => {
    setAuthError('');
    const { isValid, errors: nextErrors } = validateLoginForm({
      email,
      password,
    });
    setErrors(nextErrors);

    if (isValid) {
      const result = await login({ email, password, rememberMe });
      if (!result.success) {
        setAuthError(result.error);
      }
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.badge}>
            <Text style={styles.badgeText}>SCAMORA ACCESS</Text>
          </View>

          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>
            Sign in to continue your scam & legal awareness journey.
          </Text>

          <View style={styles.card}>
            <ScamoraInput
              label="Email"
              value={email}
              onChangeText={setEmail}
              placeholder="you@example.com"
              keyboardType="email-address"
              autoCapitalize="none"
              error={errors.email}
            />

            <ScamoraInput
              label="Password"
              value={password}
              onChangeText={setPassword}
              placeholder="Enter your password"
              secureTextEntry
              returnKeyType="done"
              onSubmitEditing={handleLogin}
              error={errors.password}
            />

            <View style={styles.rowBetween}>
              <TouchableOpacity
                onPress={() => setRememberMe((prev) => !prev)}
                style={styles.rememberRow}
              >
                <View
                  style={[
                    styles.checkbox,
                    rememberMe && styles.checkboxChecked,
                  ]}
                >
                  {rememberMe ? <Text style={styles.checkmark}>✓</Text> : null}
                </View>
                <Text style={styles.rememberText}>Remember Me</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() =>
                  Alert.alert(
                    'Forgot Password',
                    'Password reset instructions will be sent to your email.'
                  )
                }
              >
                <Text style={styles.forgotText}>Forgot Password?</Text>
              </TouchableOpacity>
            </View>

            {authError ? (
              <View style={styles.authErrorBox}>
                <Text style={styles.authErrorText}>{authError}</Text>
              </View>
            ) : null}

            <ScamoraButton
              title="Login"
              variant="primary"
              onPress={handleLogin}
              style={styles.submitBtn}
            />
          </View>

          <View style={styles.footerRow}>
            <Text style={styles.footerText}>Don&apos;t have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Register')}>
              <Text style={styles.footerLink}>Register</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.midnightBlack,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.lg,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.deepNavy,
    borderRadius: borderRadius.pill,
    borderWidth: 1,
    borderColor: 'rgba(25, 217, 242, 0.35)',
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    marginBottom: spacing.md,
  },
  badgeText: {
    color: colors.neonCyan,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.semibold,
    letterSpacing: 1.4,
  },
  title: {
    color: colors.white,
    fontSize: typography.fontSize.xxl,
    fontWeight: typography.fontWeight.bold,
    marginBottom: spacing.xs,
  },
  subtitle: {
    color: colors.textSecondary,
    fontSize: typography.fontSize.sm,
    marginBottom: spacing.xl,
  },
  card: {
    backgroundColor: 'rgba(6, 27, 43, 0.65)',
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    ...shadows.md,
  },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  rememberRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: borderRadius.xs,
    borderWidth: 1.5,
    borderColor: colors.skyBlue,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  checkboxChecked: {
    backgroundColor: colors.emeraldGreen,
    borderColor: colors.emeraldGreen,
  },
  checkmark: {
    color: colors.midnightBlack,
    fontSize: 12,
    fontWeight: typography.fontWeight.bold,
  },
  rememberText: {
    color: colors.textSecondary,
    fontSize: typography.fontSize.sm,
  },
  forgotText: {
    color: colors.neonCyan,
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.semibold,
  },
  submitBtn: {
    marginTop: spacing.xs,
  },
  authErrorBox: {
    backgroundColor: 'rgba(255, 100, 124, 0.14)',
    borderWidth: 1,
    borderColor: colors.dangerRed,
    borderRadius: borderRadius.sm,
    padding: spacing.sm,
    marginBottom: spacing.md,
  },
  authErrorText: {
    color: colors.dangerRed,
    fontSize: typography.fontSize.sm,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: spacing.xl,
  },
  footerText: {
    color: colors.textSecondary,
    fontSize: typography.fontSize.sm,
  },
  footerLink: {
    color: colors.emeraldGreen,
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.bold,
  },
});
