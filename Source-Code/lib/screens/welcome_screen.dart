import 'dart:math' as math;
import 'package:flutter/material.dart';
import '../theme/app_theme.dart';

/// Futuristic dark WelcomeScreen for the Scamora application.
///
/// Displays the SCAMORA brand name, the tagline
/// "Stay Alert. Stay Safe. Stop Scams.", a custom vector cybersecurity
/// shield illustration, and Login / Register action buttons.
class WelcomeScreen extends StatelessWidget {
  const WelcomeScreen({
    super.key,
    this.onLogin,
    this.onRegister,
  });

  final VoidCallback? onLogin;
  final VoidCallback? onRegister;

  @override
  Widget build(BuildContext context) {
    final textTheme = Theme.of(context).textTheme;

    return Scaffold(
      backgroundColor: ScamoraColors.midnightBlack,
      body: Stack(
        children: [
          // Futuristic dark gradient & subtle cyber-grid backdrop
          const Positioned.fill(
            child: _CyberBackdrop(),
          ),

          SafeArea(
            child: Padding(
              padding: ScamoraSpacing.screenPadding,
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  const SizedBox(height: ScamoraSpacing.md),

                  // Top status pill
                  Center(
                    child: Container(
                      padding: const EdgeInsets.symmetric(
                        horizontal: ScamoraSpacing.md,
                        vertical: ScamoraSpacing.xs + 2,
                      ),
                      decoration: BoxDecoration(
                        color: ScamoraColors.deepNavy.withValues(alpha: 0.85),
                        borderRadius: ScamoraRadius.badge,
                        border: Border.all(
                          color: ScamoraColors.neonCyan.withValues(alpha: 0.35),
                        ),
                      ),
                      child: Row(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          Container(
                            width: 8,
                            height: 8,
                            decoration: const BoxDecoration(
                              color: ScamoraColors.emeraldGreen,
                              shape: BoxShape.circle,
                            ),
                          ),
                          const SizedBox(width: ScamoraSpacing.sm),
                          Text(
                            'LEGAL & SCAM AWARENESS',
                            style: textTheme.bodySmall?.copyWith(
                              color: ScamoraColors.skyBlue,
                              letterSpacing: 1.4,
                              fontWeight: FontWeight.w600,
                            ),
                          ),
                        ],
                      ),
                    ),
                  ),

                  const Spacer(),

                  // Cybersecurity Shield & Network Illustration
                  const Center(
                    child: _CyberSecurityIllustration(size: 220),
                  ),

                  const SizedBox(height: ScamoraSpacing.xl),

                  // Brand Name: SCAMORA
                  Center(
                    child: ShaderMask(
                      shaderCallback: (bounds) => const LinearGradient(
                        colors: [
                          ScamoraColors.white,
                          ScamoraColors.skyBlue,
                          ScamoraColors.neonCyan,
                        ],
                        begin: Alignment.topLeft,
                        end: Alignment.bottomRight,
                      ).createShader(bounds),
                      child: Text(
                        'SCAMORA',
                        textAlign: TextAlign.center,
                        style: textTheme.displaySmall?.copyWith(
                          fontSize: 38,
                          fontWeight: FontWeight.w800,
                          letterSpacing: 6.0,
                          color: ScamoraColors.white,
                        ),
                      ),
                    ),
                  ),

                  const SizedBox(height: ScamoraSpacing.sm),

                  // Official Tagline
                  Text(
                    'Stay Alert. Stay Safe. Stop Scams.',
                    textAlign: TextAlign.center,
                    style: textTheme.titleLarge?.copyWith(
                      color: ScamoraColors.skyBlue,
                      fontWeight: FontWeight.w500,
                      letterSpacing: 0.4,
                    ),
                  ),

                  const SizedBox(height: ScamoraSpacing.md),

                  // Brief supporting description
                  Padding(
                    padding: const EdgeInsets.symmetric(
                      horizontal: ScamoraSpacing.md,
                    ),
                    child: Text(
                      'Learn your rights, recognize digital threats, and access trusted legal guidance in one place.',
                      textAlign: TextAlign.center,
                      style: textTheme.bodyMedium?.copyWith(
                        color: ScamoraColors.textSecondary,
                      ),
                    ),
                  ),

                  const Spacer(),

                  // Primary Login Button
                  Container(
                    decoration: BoxDecoration(
                      borderRadius: ScamoraRadius.button,
                      boxShadow: ScamoraShadows.emeraldGlow,
                    ),
                    child: ElevatedButton(
                      onPressed: onLogin ?? () {},
                      style: ElevatedButton.styleFrom(
                        backgroundColor: ScamoraColors.emeraldGreen,
                        foregroundColor: ScamoraColors.midnightBlack,
                        minimumSize: const Size.fromHeight(54),
                        shape: RoundedRectangleBorder(
                          borderRadius: ScamoraRadius.button,
                        ),
                      ),
                      child: const Text(
                        'Login',
                        style: TextStyle(
                          fontSize: 16,
                          fontWeight: FontWeight.w700,
                          letterSpacing: 0.5,
                        ),
                      ),
                    ),
                  ),

                  const SizedBox(height: ScamoraSpacing.md),

                  // Secondary Register Button
                  OutlinedButton(
                    onPressed: onRegister ?? () {},
                    style: OutlinedButton.styleFrom(
                      foregroundColor: ScamoraColors.neonCyan,
                      backgroundColor:
                          ScamoraColors.deepNavy.withValues(alpha: 0.65),
                      minimumSize: const Size.fromHeight(54),
                      side: const BorderSide(
                        color: ScamoraColors.electricBlue,
                        width: 1.5,
                      ),
                      shape: RoundedRectangleBorder(
                        borderRadius: ScamoraRadius.button,
                      ),
                    ),
                    child: const Text(
                      'Register',
                      style: TextStyle(
                        fontSize: 16,
                        fontWeight: FontWeight.w600,
                        letterSpacing: 0.5,
                      ),
                    ),
                  ),

                  const SizedBox(height: ScamoraSpacing.lg),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}

/// Futuristic dark radial glow and subtle circuit grid background.
class _CyberBackdrop extends StatelessWidget {
  const _CyberBackdrop();

  @override
  Widget build(BuildContext context) {
    return CustomPaint(
      painter: _CyberBackdropPainter(),
      child: Container(
        decoration: BoxDecoration(
          gradient: RadialGradient(
            center: const Alignment(0, -0.25),
            radius: 0.95,
            colors: [
              ScamoraColors.electricBlue.withValues(alpha: 0.16),
              ScamoraColors.deepNavy.withValues(alpha: 0.45),
              ScamoraColors.midnightBlack,
            ],
            stops: const [0.0, 0.48, 1.0],
          ),
        ),
      ),
    );
  }
}

class _CyberBackdropPainter extends CustomPainter {
  @override
  void paint(Canvas canvas, Size size) {
    final gridPaint = Paint()
      ..color = ScamoraColors.skyBlue.withValues(alpha: 0.045)
      ..strokeWidth = 1.0;

    const step = 36.0;
    for (double x = 0; x < size.width; x += step) {
      canvas.drawLine(Offset(x, 0), Offset(x, size.height), gridPaint);
    }
    for (double y = 0; y < size.height; y += step) {
      canvas.drawLine(Offset(0, y), Offset(size.width, y), gridPaint);
    }
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}

/// Custom-drawn cybersecurity shield illustration with radar rings and nodes.
class _CyberSecurityIllustration extends StatelessWidget {
  const _CyberSecurityIllustration({required this.size});

  final double size;

  @override
  Widget build(BuildContext context) {
    return Container(
      width: size,
      height: size,
      decoration: BoxDecoration(
        shape: BoxShape.circle,
        boxShadow: ScamoraShadows.cyanGlow,
      ),
      child: CustomPaint(
        size: Size.square(size),
        painter: _CyberShieldPainter(),
      ),
    );
  }
}

class _CyberShieldPainter extends CustomPainter {
  @override
  void paint(Canvas canvas, Size size) {
    final center = Offset(size.width / 2, size.height / 2);
    final outerRadius = size.width * 0.46;

    // Outer dashed-style radar ring
    final ringPaint = Paint()
      ..color = ScamoraColors.electricBlue.withValues(alpha: 0.35)
      ..style = PaintingStyle.stroke
      ..strokeWidth = 1.5;
    canvas.drawCircle(center, outerRadius, ringPaint);
    canvas.drawCircle(
      center,
      outerRadius * 0.78,
      ringPaint..color = ScamoraColors.neonCyan.withValues(alpha: 0.25),
    );

    // Orbiting cyber nodes
    final nodePaint = Paint()..color = ScamoraColors.neonCyan;
    final nodeGlowPaint = Paint()
      ..color = ScamoraColors.neonCyan.withValues(alpha: 0.25);

    const angles = [-0.6, 0.55, 2.3, 3.6];
    for (final angle in angles) {
      final pos = Offset(
        center.dx + outerRadius * math.cos(angle),
        center.dy + outerRadius * math.sin(angle),
      );
      canvas.drawCircle(pos, 7, nodeGlowPaint);
      canvas.drawCircle(pos, 3.5, nodePaint);
    }

    // Shield path
    final shieldWidth = size.width * 0.48;
    final shieldHeight = size.height * 0.56;
    final top = center.dy - shieldHeight * 0.48;
    final left = center.dx - shieldWidth / 2;
    final right = center.dx + shieldWidth / 2;
    final bottom = center.dy + shieldHeight * 0.52;

    final shieldPath = Path()
      ..moveTo(center.dx, top)
      ..lineTo(right, top + shieldHeight * 0.16)
      ..quadraticBezierTo(
        right,
        top + shieldHeight * 0.62,
        center.dx,
        bottom,
      )
      ..quadraticBezierTo(
        left,
        top + shieldHeight * 0.62,
        left,
        top + shieldHeight * 0.16,
      )
      ..close();

    // Shield fill
    final fillPaint = Paint()
      ..shader = const LinearGradient(
        begin: Alignment.topCenter,
        end: Alignment.bottomCenter,
        colors: [
          ScamoraColors.surfaceElevated,
          ScamoraColors.deepNavy,
        ],
      ).createShader(Rect.fromLTRB(left, top, right, bottom));
    canvas.drawPath(shieldPath, fillPaint);

    // Shield glowing border
    final borderPaint = Paint()
      ..shader = const LinearGradient(
        begin: Alignment.topLeft,
        end: Alignment.bottomRight,
        colors: [
          ScamoraColors.neonCyan,
          ScamoraColors.electricBlue,
          ScamoraColors.emeraldGreen,
        ],
      ).createShader(Rect.fromLTRB(left, top, right, bottom))
      ..style = PaintingStyle.stroke
      ..strokeWidth = 2.6;
    canvas.drawPath(shieldPath, borderPaint);

    // Inner lock / check emblem
    final lockBodyRect = RRect.fromRectAndRadius(
      Rect.fromCenter(
        center: Offset(center.dx, center.dy + 6),
        width: shieldWidth * 0.36,
        height: shieldHeight * 0.24,
      ),
      const Radius.circular(6),
    );
    final lockPaint = Paint()
      ..color = ScamoraColors.emeraldGreen.withValues(alpha: 0.22);
    final lockBorderPaint = Paint()
      ..color = ScamoraColors.emeraldGreen
      ..style = PaintingStyle.stroke
      ..strokeWidth = 2.2;

    canvas.drawRRect(lockBodyRect, lockPaint);
    canvas.drawRRect(lockBodyRect, lockBorderPaint);

    // Lock shackle
    final shackleRect = Rect.fromCenter(
      center: Offset(center.dx, center.dy - shieldHeight * 0.08),
      width: shieldWidth * 0.22,
      height: shieldHeight * 0.18,
    );
    canvas.drawArc(
      shackleRect,
      math.pi,
      math.pi,
      false,
      lockBorderPaint..color = ScamoraColors.neonCyan,
    );
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}
