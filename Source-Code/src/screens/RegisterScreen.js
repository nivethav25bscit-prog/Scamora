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
import { validateRegisterForm } from '../utils/validation';

export default function RegisterScreen({ navigation }) {
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [errors, setErrors] = useState({});
  const [authError, setAuthError] = useState('');

  const handleRegister = async () => {
    setAuthError('');
    const { isValid, errors: nextErrors } = validateRegisterForm({
      name,
      email,
      password,
      confirmPassword,
      acceptedTerms,
    });
    setErrors(nextErrors);

    if (isValid) {
      const result = await register({ name, email, password });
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
            <Text style={styles.badgeText}>CREATE ACCOUNT</Text>
          </View>

          <Text style={styles.title}>Join Scamora</Text>
          <Text style={styles.subtitle}>
            Build your awareness and stay protected from scams.
          </Text>

          <View style={styles.card}>
            <ScamoraInput
              label="Name"
              value={name}
              onChangeText={setName}
              placeholder="Enter your full name"
              error={errors.name}
            />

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
              placeholder="Create a strong password"
              secureTextEntry
              error={errors.password}
            />

            <ScamoraInput
              label="Confirm Password"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              placeholder="Re-enter your password"
              secureTextEntry
              returnKeyType="done"
              onSubmitEditing={handleRegister}
              error={errors.confirmPassword}
            />

            <View style={styles.termsRow}>
              <TouchableOpacity
                onPress={() => setAcceptedTerms((prev) => !prev)}
                style={[
                  styles.checkbox,
                  acceptedTerms && styles.checkboxChecked,
                ]}
              >
                {acceptedTerms ? (
                  <Text style={styles.checkmark}>✓</Text>
                ) : null}
              </TouchableOpacity>
              <Text style={styles.termsText}>I agree to the </Text>
              <TouchableOpacity
                onPress={() =>
                  Alert.alert(
                    'Terms and Conditions',
                    'Scamora provides educational legal and scam awareness resources and does not constitute formal legal representation.'
                  )
                }
              >
                <Text style={styles.termsLink}>Terms and Conditions</Text>
              </TouchableOpacity>
            </View>
            {errors.terms ? (
              <Text style={styles.termsError}>{errors.terms}</Text>
            ) : null}

            {authError ? (
              <View style={styles.authErrorBox}>
                <Text style={styles.authErrorText}>{authError}</Text>
              </View>
            ) : null}

            <ScamoraButton
              title="Register"
              variant="primary"
              onPress={handleRegister}
              style={styles.submitBtn}
            />
          </View>

          <View style={styles.footerRow}>
            <Text style={styles.footerText}>Already have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text style={styles.footerLink}>Login</Text>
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
    borderColor: 'rgba(0, 201, 139, 0.4)',
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    marginBottom: spacing.md,
  },
  badgeText: {
    color: colors.emeraldGreen,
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
  termsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginBottom: spacing.xs,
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
  termsText: {
    color: colors.textSecondary,
    fontSize: typography.fontSize.sm,
  },
  termsLink: {
    color: colors.neonCyan,
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.semibold,
    textDecorationLine: 'underline',
  },
  termsError: {
    color: colors.dangerRed,
    fontSize: typography.fontSize.xs,
    marginBottom: spacing.md,
  },
  submitBtn: {
    marginTop: spacing.md,
  },
  authErrorBox: {
    backgroundColor: 'rgba(255, 100, 124, 0.14)',
    borderWidth: 1,
    borderColor: colors.dangerRed,
    borderRadius: borderRadius.sm,
    padding: spacing.sm,
    marginTop: spacing.sm,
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
