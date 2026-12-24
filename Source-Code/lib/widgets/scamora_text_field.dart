import 'package:flutter/material.dart';
import '../theme/app_theme.dart';

/// Shared futuristic dark-themed text field for Scamora forms.
///
/// Supports optional password visibility toggling when [isPassword] is true.
class ScamoraTextField extends StatefulWidget {
  const ScamoraTextField({
    super.key,
    required this.label,
    required this.hintText,
    this.controller,
    this.prefixIcon,
    this.keyboardType = TextInputType.text,
    this.textInputAction = TextInputAction.next,
    this.isPassword = false,
    this.validator,
    this.onFieldSubmitted,
    this.autofillHints,
  });

  final String label;
  final String hintText;
  final TextEditingController? controller;
  final IconData? prefixIcon;
  final TextInputType keyboardType;
  final TextInputAction textInputAction;
  final bool isPassword;
  final String? Function(String?)? validator;
  final void Function(String)? onFieldSubmitted;
  final Iterable<String>? autofillHints;

  @override
  State<ScamoraTextField> createState() => _ScamoraTextFieldState();
}

class _ScamoraTextFieldState extends State<ScamoraTextField> {
  late bool _obscureText;

  @override
  void initState() {
    super.initState();
    _obscureText = widget.isPassword;
  }

  @override
  Widget build(BuildContext context) {
    final textTheme = Theme.of(context).textTheme;

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          widget.label,
          style: textTheme.bodyMedium?.copyWith(
            color: ScamoraColors.skyBlue,
            fontWeight: FontWeight.w600,
          ),
        ),
        const SizedBox(height: ScamoraSpacing.sm),
        TextFormField(
          controller: widget.controller,
          keyboardType: widget.keyboardType,
          textInputAction: widget.textInputAction,
          obscureText: _obscureText,
          validator: widget.validator,
          onFieldSubmitted: widget.onFieldSubmitted,
          autofillHints: widget.autofillHints,
          style: textTheme.bodyLarge?.copyWith(color: ScamoraColors.white),
          cursorColor: ScamoraColors.neonCyan,
          decoration: InputDecoration(
            hintText: widget.hintText,
            hintStyle: textTheme.bodyMedium?.copyWith(
              color: ScamoraColors.textMuted,
            ),
            filled: true,
            fillColor: ScamoraColors.deepNavy,
            contentPadding: const EdgeInsets.symmetric(
              horizontal: ScamoraSpacing.md,
              vertical: ScamoraSpacing.md,
            ),
            prefixIcon: widget.prefixIcon != null
                ? Icon(
                    widget.prefixIcon,
                    color: ScamoraColors.skyBlue,
                    size: 20,
                  )
                : null,
            suffixIcon: widget.isPassword
                ? IconButton(
                    onPressed: () {
                      setState(() {
                        _obscureText = !_obscureText;
                      });
                    },
                    tooltip: _obscureText ? 'Show password' : 'Hide password',
                    icon: Icon(
                      _obscureText
                          ? Icons.visibility_outlined
                          : Icons.visibility_off_outlined,
                      color: ScamoraColors.textSecondary,
                      size: 20,
                    ),
                  )
                : null,
            border: OutlineInputBorder(
              borderRadius: ScamoraRadius.button,
              borderSide: const BorderSide(color: ScamoraColors.borderSubtle),
            ),
            enabledBorder: OutlineInputBorder(
              borderRadius: ScamoraRadius.button,
              borderSide: const BorderSide(color: ScamoraColors.borderSubtle),
            ),
            focusedBorder: OutlineInputBorder(
              borderRadius: ScamoraRadius.button,
              borderSide: const BorderSide(
                color: ScamoraColors.neonCyan,
                width: 1.5,
              ),
            ),
            errorBorder: OutlineInputBorder(
              borderRadius: ScamoraRadius.button,
              borderSide: const BorderSide(
                color: ScamoraColors.dangerRed,
                width: 1.2,
              ),
            ),
            focusedErrorBorder: OutlineInputBorder(
              borderRadius: ScamoraRadius.button,
              borderSide: const BorderSide(
                color: ScamoraColors.dangerRed,
                width: 1.5,
              ),
            ),
            errorStyle: textTheme.bodySmall?.copyWith(
              color: ScamoraColors.dangerRed,
            ),
          ),
        ),
      ],
    );
  }
}
