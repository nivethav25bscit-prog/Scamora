import 'package:flutter/material.dart';
import '../theme/app_theme.dart';
import '../widgets/scamora_button.dart';
import '../widgets/scamora_text_field.dart';

/// Keyboard-friendly futuristic dark LoginScreen for Scamora.
class LoginScreen extends StatefulWidget {
  const LoginScreen({
    super.key,
    this.onLogin,
    this.onRegisterTap,
    this.onForgotPasswordTap,
  });

  final void Function(String email, String password, bool rememberMe)? onLogin;
  final VoidCallback? onRegisterTap;
  final VoidCallback? onForgotPasswordTap;

  @override
  State<LoginScreen> createState() => _LoginScreenState();
}

class _LoginScreenState extends State<LoginScreen> {
  final _formKey = GlobalKey<FormState>();
  final _emailController = TextEditingController();
  final _passwordController = TextEditingController();
  bool _rememberMe = false;

  @override
  void dispose() {
    _emailController.dispose();
    _passwordController.dispose();
    super.dispose();
  }

  void _submit() {
    FocusScope.of(context).unfocus();
    if (_formKey.currentState?.validate() ?? false) {
      widget.onLogin?.call(
        _emailController.text.trim(),
        _passwordController.text,
        _rememberMe,
      );
    }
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

                  // Header badge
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
                          color: ScamoraColors.neonCyan.withValues(alpha: 0.35),
                        ),
                      ),
                      child: Text(
                        'SCAMORA ACCESS',
                        style: textTheme.bodySmall?.copyWith(
                          color: ScamoraColors.neonCyan,
                          letterSpacing: 1.4,
                          fontWeight: FontWeight.w600,
                        ),
                      ),
                    ),
                  ),

                  const SizedBox(height: ScamoraSpacing.md),

                  Text(
                    'Welcome Back',
                    style: textTheme.headlineLarge?.copyWith(
                      color: ScamoraColors.white,
                    ),
                  ),
                  const SizedBox(height: ScamoraSpacing.xs),
                  Text(
                    'Sign in to continue your scam & legal awareness journey.',
                    style: textTheme.bodyMedium?.copyWith(
                      color: ScamoraColors.textSecondary,
                    ),
                  ),

                  const SizedBox(height: ScamoraSpacing.xl),

                  // Form Card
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
                          hintText: 'Enter your password',
                          controller: _passwordController,
                          prefixIcon: Icons.lock_outline,
                          isPassword: true,
                          textInputAction: TextInputAction.done,
                          autofillHints: const [AutofillHints.password],
                          onFieldSubmitted: (_) => _submit(),
                          validator: (value) {
                            if (value == null || value.isEmpty) {
                              return 'Please enter your password.';
                            }
                            if (value.length < 6) {
                              return 'Password must be at least 6 characters.';
                            }
                            return null;
                          },
                        ),

                        const SizedBox(height: ScamoraSpacing.sm),

                        // Remember Me + Forgot Password Row
                        Row(
                          mainAxisAlignment: MainAxisAlignment.spaceBetween,
                          children: [
                            InkWell(
                              onTap: () {
                                setState(() {
                                  _rememberMe = !_rememberMe;
                                });
                              },
                              borderRadius: BorderRadius.circular(
                                ScamoraRadius.xs,
                              ),
                              child: Row(
                                mainAxisSize: MainAxisSize.min,
                                children: [
                                  SizedBox(
                                    width: 24,
                                    height: 24,
                                    child: Checkbox(
                                      value: _rememberMe,
                                      onChanged: (val) {
                                        setState(() {
                                          _rememberMe = val ?? false;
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
                                  Text(
                                    'Remember Me',
                                    style: textTheme.bodyMedium?.copyWith(
                                      color: ScamoraColors.textSecondary,
                                    ),
                                  ),
                                ],
                              ),
                            ),
                            TextButton(
                              onPressed: widget.onForgotPasswordTap ?? () {},
                              child: Text(
                                'Forgot Password?',
                                style: textTheme.bodyMedium?.copyWith(
                                  color: ScamoraColors.neonCyan,
                                  fontWeight: FontWeight.w600,
                                ),
                              ),
                            ),
                          ],
                        ),

                        const SizedBox(height: ScamoraSpacing.lg),

                        ScamoraButton(
                          label: 'Login',
                          onPressed: _submit,
                          variant: ScamoraButtonVariant.primary,
                        ),
                      ],
                    ),
                  ),

                  const SizedBox(height: ScamoraSpacing.xl),

                  // Register link
                  Row(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      Text(
                        "Don't have an account? ",
                        style: textTheme.bodyMedium?.copyWith(
                          color: ScamoraColors.textSecondary,
                        ),
                      ),
                      TextButton(
                        onPressed: widget.onRegisterTap ?? () {},
                        child: Text(
                          'Register',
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
