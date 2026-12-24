import 'package:flutter/material.dart';
import '../theme/app_theme.dart';
import '../widgets/scamora_button.dart';
import '../widgets/scamora_text_field.dart';

/// Keyboard-friendly futuristic dark RegisterScreen for Scamora.
class RegisterScreen extends StatefulWidget {
  const RegisterScreen({
    super.key,
    this.onRegister,
    this.onLoginTap,
    this.onTermsTap,
  });

  final void Function(String name, String email, String password)? onRegister;
  final VoidCallback? onLoginTap;
  final VoidCallback? onTermsTap;

  @override
  State<RegisterScreen> createState() => _RegisterScreenState();
}

class _RegisterScreenState extends State<RegisterScreen> {
  final _formKey = GlobalKey<FormState>();
  final _nameController = TextEditingController();
  final _emailController = TextEditingController();
  final _passwordController = TextEditingController();
  final _confirmPasswordController = TextEditingController();
  bool _acceptedTerms = false;
  bool _showTermsError = false;

  @override
  void dispose() {
    _nameController.dispose();
    _emailController.dispose();
    _passwordController.dispose();
    _confirmPasswordController.dispose();
    super.dispose();
  }

  void _submit() {
    FocusScope.of(context).unfocus();
    final isFormValid = _formKey.currentState?.validate() ?? false;
    setState(() {
      _showTermsError = !_acceptedTerms;
    });

    if (isFormValid && _acceptedTerms) {
      widget.onRegister?.call(
        _nameController.text.trim(),
        _emailController.text.trim(),
        _passwordController.text,
      );
    }
  }

  void _showDefaultTermsDialog() {
    showDialog<void>(
      context: context,
      builder: (context) => AlertDialog(
        backgroundColor: ScamoraColors.deepNavy,
        shape: RoundedRectangleBorder(
          borderRadius: ScamoraRadius.card,
          side: const BorderSide(color: ScamoraColors.borderSubtle),
        ),
        title: const Text(
          'Terms & Conditions',
          style: TextStyle(color: ScamoraColors.white),
        ),
        content: const Text(
          'Scamora provides educational legal and scam awareness resources. '
          'By creating an account, you agree to use this information responsibly '
          'and acknowledge it does not replace formal legal counsel.',
          style: TextStyle(color: ScamoraColors.textSecondary, height: 1.5),
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(context).pop(),
            child: const Text(
              'Close',
              style: TextStyle(color: ScamoraColors.neonCyan),
            ),
          ),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final textTheme = Theme.of(context).textTheme;

    return GestureDetector(
      onTap: () => FocusScope.of(context).unfocus(),
      child: Scaffold(
        backgroundColor: ScamoraColors.midnightBlack,
        appBar: AppBar(
          backgroundColor: Colors.transparent,
          elevation: 0,
          foregroundColor: ScamoraColors.white,
        ),
        body: SafeArea(
          child: SingleChildScrollView(
            keyboardDismissBehavior: ScrollViewKeyboardDismissBehavior.onDrag,
            padding: ScamoraSpacing.screenPadding,
            child: Form(
              key: _formKey,
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  const SizedBox(height: ScamoraSpacing.sm),

                  Align(
                    alignment: Alignment.centerLeft,
                    child: Container(
                      padding: const EdgeInsets.symmetric(
                        horizontal: ScamoraSpacing.md,
                        vertical: ScamoraSpacing.xs + 2,
                      ),
                      decoration: BoxDecoration(
                        color: ScamoraColors.deepNavy,
                        borderRadius: ScamoraRadius.badge,
                        border: Border.all(
                          color: ScamoraColors.emeraldGreen.withValues(alpha: 0.4),
                        ),
                      ),
                      child: Text(
                        'CREATE ACCOUNT',
                        style: textTheme.bodySmall?.copyWith(
                          color: ScamoraColors.emeraldGreen,
                          letterSpacing: 1.4,
                          fontWeight: FontWeight.w600,
                        ),
                      ),
                    ),
                  ),

                  const SizedBox(height: ScamoraSpacing.md),

                  Text(
                    'Join Scamora',
                    style: textTheme.headlineLarge?.copyWith(
                      color: ScamoraColors.white,
                    ),
                  ),
                  const SizedBox(height: ScamoraSpacing.xs),
                  Text(
                    'Build your awareness and stay protected from scams.',
                    style: textTheme.bodyMedium?.copyWith(
                      color: ScamoraColors.textSecondary,
                    ),
                  ),

                  const SizedBox(height: ScamoraSpacing.xl),

                  // Registration Form Card
                  Container(
                    padding: ScamoraSpacing.cardPadding,
                    decoration: BoxDecoration(
                      color: ScamoraColors.deepNavy.withValues(alpha: 0.55),
                      borderRadius: ScamoraRadius.card,
                      border: Border.all(color: ScamoraColors.borderSubtle),
                      boxShadow: ScamoraShadows.md,
                    ),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.stretch,
                      children: [
                        ScamoraTextField(
                          label: 'Name',
                          hintText: 'Enter your full name',
                          controller: _nameController,
                          prefixIcon: Icons.person_outline,
                          keyboardType: TextInputType.name,
                          textInputAction: TextInputAction.next,
                          autofillHints: const [AutofillHints.name],
                          validator: (value) {
                            if (value == null || value.trim().isEmpty) {
                              return 'Please enter your name.';
                            }
                            return null;
                          },
                        ),

                        const SizedBox(height: ScamoraSpacing.md),

                        ScamoraTextField(
                          label: 'Email',
                          hintText: 'you@example.com',
                          controller: _emailController,
                          prefixIcon: Icons.email_outlined,
                          keyboardType: TextInputType.emailAddress,
                          textInputAction: TextInputAction.next,
                          autofillHints: const [AutofillHints.email],
                          validator: (value) {
                            final text = value?.trim() ?? '';
                            if (text.isEmpty) {
                              return 'Please enter your email address.';
                            }
                            if (!text.contains('@') || !text.contains('.')) {
                              return 'Enter a valid email address.';
                            }
                            return null;
                          },
                        ),

                        const SizedBox(height: ScamoraSpacing.md),

                        ScamoraTextField(
                          label: 'Password',
                          hintText: 'Create a strong password',
                          controller: _passwordController,
                          prefixIcon: Icons.lock_outline,
                          isPassword: true,
                          textInputAction: TextInputAction.next,
                          autofillHints: const [AutofillHints.newPassword],
                          validator: (value) {
                            if (value == null || value.isEmpty) {
                              return 'Please enter a password.';
                            }
                            if (value.length < 6) {
                              return 'Password must be at least 6 characters.';
                            }
                            return null;
                          },
                        ),

                        const SizedBox(height: ScamoraSpacing.md),

                        ScamoraTextField(
                          label: 'Confirm Password',
                          hintText: 'Re-enter your password',
                          controller: _confirmPasswordController,
                          prefixIcon: Icons.verified_user_outlined,
                          isPassword: true,
                          textInputAction: TextInputAction.done,
                          onFieldSubmitted: (_) => _submit(),
                          validator: (value) {
                            if (value == null || value.isEmpty) {
                              return 'Please confirm your password.';
                            }
                            if (value != _passwordController.text) {
                              return 'Passwords do not match.';
                            }
                            return null;
                          },
                        ),

                        const SizedBox(height: ScamoraSpacing.md),

                        // Terms and Conditions Checkbox + Button
                        Row(
                          crossAxisAlignment: CrossAxisAlignment.center,
                          children: [
                            SizedBox(
                              width: 24,
                              height: 24,
                              child: Checkbox(
                                value: _acceptedTerms,
                                onChanged: (val) {
                                  setState(() {
                                    _acceptedTerms = val ?? false;
                                    if (_acceptedTerms) {
                                      _showTermsError = false;
                                    }
                                  });
                                },
                                activeColor: ScamoraColors.emeraldGreen,
                                checkColor: ScamoraColors.midnightBlack,
                                side: const BorderSide(
                                  color: ScamoraColors.skyBlue,
                                ),
                              ),
                            ),
                            const SizedBox(width: ScamoraSpacing.sm),
                            Expanded(
                              child: Wrap(
                                crossAxisAlignment: WrapCrossAlignment.center,
                                children: [
                                  Text(
                                    'I agree to the ',
                                    style: textTheme.bodyMedium?.copyWith(
                                      color: ScamoraColors.textSecondary,
                                    ),
                                  ),
                                  TextButton(
                                    onPressed: widget.onTermsTap ??
                                        _showDefaultTermsDialog,
                                    style: TextButton.styleFrom(
                                      padding: EdgeInsets.zero,
                                      minimumSize: Size.zero,
                                      tapTargetSize:
                                          MaterialTapTargetSize.shrinkWrap,
                                    ),
                                    child: Text(
                                      'Terms and Conditions',
                                      style: textTheme.bodyMedium?.copyWith(
                                        color: ScamoraColors.neonCyan,
                                        fontWeight: FontWeight.w600,
                                        decoration: TextDecoration.underline,
                                        decorationColor: ScamoraColors.neonCyan,
                                      ),
                                    ),
                                  ),
                                ],
                              ),
                            ),
                          ],
                        ),

                        if (_showTermsError) ...[
                          const SizedBox(height: ScamoraSpacing.xs),
                          Text(
                            'You must accept the Terms and Conditions to register.',
                            style: textTheme.bodySmall?.copyWith(
                              color: ScamoraColors.dangerRed,
                            ),
                          ),
                        ],

                        const SizedBox(height: ScamoraSpacing.lg),

                        ScamoraButton(
                          label: 'Register',
                          onPressed: _submit,
                          variant: ScamoraButtonVariant.primary,
                        ),
                      ],
                    ),
                  ),

                  const SizedBox(height: ScamoraSpacing.xl),

                  // Login link
                  Row(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      Text(
                        'Already have an account? ',
                        style: textTheme.bodyMedium?.copyWith(
                          color: ScamoraColors.textSecondary,
                        ),
                      ),
                      TextButton(
                        onPressed: widget.onLoginTap ?? () {},
                        child: Text(
                          'Login',
                          style: textTheme.bodyMedium?.copyWith(
                            color: ScamoraColors.emeraldGreen,
                            fontWeight: FontWeight.w700,
                          ),
                        ),
                      ),
                    ],
                  ),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }
}
