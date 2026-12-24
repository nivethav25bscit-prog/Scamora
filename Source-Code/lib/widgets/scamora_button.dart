import 'package:flutter/material.dart';
import '../theme/app_theme.dart';

enum ScamoraButtonVariant {
  primary,
  secondary,
}

/// Shared primary and secondary button component for Scamora.
class ScamoraButton extends StatelessWidget {
  const ScamoraButton({
    super.key,
    required this.label,
    required this.onPressed,
    this.variant = ScamoraButtonVariant.primary,
    this.isLoading = false,
    this.icon,
  });

  final String label;
  final VoidCallback? onPressed;
  final ScamoraButtonVariant variant;
  final bool isLoading;
  final IconData? icon;

  @override
  Widget build(BuildContext context) {
    final isPrimary = variant == ScamoraButtonVariant.primary;

    final child = isLoading
        ? SizedBox(
            width: 20,
            height: 20,
            child: CircularProgressIndicator(
              strokeWidth: 2.2,
              valueColor: AlwaysStoppedAnimation<Color>(
                isPrimary
                    ? ScamoraColors.midnightBlack
                    : ScamoraColors.neonCyan,
              ),
            ),
          )
        : Row(
            mainAxisSize: MainAxisSize.min,
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              if (icon != null) ...[
                Icon(icon, size: 18),
                const SizedBox(width: ScamoraSpacing.sm),
              ],
              Text(
                label,
                style: TextStyle(
                  fontSize: 16,
                  fontWeight: isPrimary ? FontWeight.w700 : FontWeight.w600,
                  letterSpacing: 0.5,
                ),
              ),
            ],
          );

    if (isPrimary) {
      return Container(
        decoration: BoxDecoration(
          borderRadius: ScamoraRadius.button,
          boxShadow: onPressed != null ? ScamoraShadows.emeraldGlow : null,
        ),
        child: ElevatedButton(
          onPressed: isLoading ? null : onPressed,
          style: ElevatedButton.styleFrom(
            backgroundColor: ScamoraColors.emeraldGreen,
            foregroundColor: ScamoraColors.midnightBlack,
            disabledBackgroundColor:
                ScamoraColors.emeraldGreen.withValues(alpha: 0.45),
            minimumSize: const Size.fromHeight(54),
            shape: RoundedRectangleBorder(
              borderRadius: ScamoraRadius.button,
            ),
          ),
          child: child,
        ),
      );
    }

    return OutlinedButton(
      onPressed: isLoading ? null : onPressed,
      style: OutlinedButton.styleFrom(
        foregroundColor: ScamoraColors.neonCyan,
        backgroundColor: ScamoraColors.deepNavy.withValues(alpha: 0.65),
        minimumSize: const Size.fromHeight(54),
        side: const BorderSide(
          color: ScamoraColors.electricBlue,
          width: 1.5,
        ),
        shape: RoundedRectangleBorder(
          borderRadius: ScamoraRadius.button,
        ),
      ),
      child: child,
    );
  }
}
