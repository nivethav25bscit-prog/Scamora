import 'package:flutter/material.dart';

/// Official Scamora Color Palette.
class ScamoraColors {
  ScamoraColors._();

  static const Color midnightBlack = Color(0xFF05090D);
  static const Color deepNavy = Color(0xFF061B2B);
  static const Color emeraldGreen = Color(0xFF00C98B);
  static const Color electricBlue = Color(0xFF087BC2);
  static const Color neonCyan = Color(0xFF19D9F2);
  static const Color skyBlue = Color(0xFF69CFFF);
  static const Color white = Color(0xFFFFFFFF);
  static const Color warningYellow = Color(0xFFFFD54F);
  static const Color dangerRed = Color(0xFFFF647C);

  // Supporting surface & text tones
  static const Color surfaceElevated = Color(0xFF0B253A);
  static const Color textSecondary = Color(0xFFB3C7D6);
  static const Color textMuted = Color(0xFF7A95AA);
  static const Color borderSubtle = Color(0x2E69CFFF);
}

/// Spacing scale in logical pixels.
class ScamoraSpacing {
  ScamoraSpacing._();

  static const double xxs = 2.0;
  static const double xs = 4.0;
  static const double sm = 8.0;
  static const double md = 16.0;
  static const double lg = 24.0;
  static const double xl = 32.0;
  static const double xxl = 48.0;

  static const EdgeInsets screenPadding = EdgeInsets.symmetric(
    horizontal: md,
    vertical: 20.0,
  );
  static const EdgeInsets cardPadding = EdgeInsets.all(md);
}

/// Border radius tokens.
class ScamoraRadius {
  ScamoraRadius._();

  static const double xs = 4.0;
  static const double sm = 8.0;
  static const double md = 12.0;
  static const double lg = 16.0;
  static const double xl = 24.0;
  static const double pill = 9999.0;

  static final BorderRadius card = BorderRadius.circular(lg);
  static final BorderRadius button = BorderRadius.circular(md);
  static final BorderRadius badge = BorderRadius.circular(pill);
}

/// Shadow presets for cards, elevated sheets, and brand accents.
class ScamoraShadows {
  ScamoraShadows._();

  static const List<BoxShadow> sm = [
    BoxShadow(
      color: Color(0x40000000),
      offset: Offset(0, 2),
      blurRadius: 4,
    ),
  ];

  static const List<BoxShadow> md = [
    BoxShadow(
      color: Color(0x59000000),
      offset: Offset(0, 6),
      blurRadius: 12,
    ),
  ];

  static const List<BoxShadow> lg = [
    BoxShadow(
      color: Color(0x73000000),
      offset: Offset(0, 12),
      blurRadius: 24,
    ),
  ];

  static const List<BoxShadow> cyanGlow = [
    BoxShadow(
      color: Color(0x4D19D9F2),
      offset: Offset(0, 4),
      blurRadius: 14,
    ),
  ];

  static const List<BoxShadow> emeraldGlow = [
    BoxShadow(
      color: Color(0x4D00C98B),
      offset: Offset(0, 4),
      blurRadius: 14,
    ),
  ];
}

/// Typography scale for Scamora.
class ScamoraTypography {
  ScamoraTypography._();

  static const TextTheme textTheme = TextTheme(
    displaySmall: TextStyle(
      fontSize: 34,
      fontWeight: FontWeight.w700,
      height: 1.2,
      letterSpacing: -0.5,
      color: ScamoraColors.white,
    ),
    headlineLarge: TextStyle(
      fontSize: 28,
      fontWeight: FontWeight.w700,
      height: 1.25,
      letterSpacing: -0.3,
      color: ScamoraColors.white,
    ),
    headlineMedium: TextStyle(
      fontSize: 22,
      fontWeight: FontWeight.w600,
      height: 1.3,
      letterSpacing: -0.2,
      color: ScamoraColors.white,
    ),
    titleLarge: TextStyle(
      fontSize: 18,
      fontWeight: FontWeight.w600,
      height: 1.35,
      color: ScamoraColors.white,
    ),
    bodyLarge: TextStyle(
      fontSize: 16,
      fontWeight: FontWeight.w400,
      height: 1.5,
      color: ScamoraColors.white,
    ),
    bodyMedium: TextStyle(
      fontSize: 14,
      fontWeight: FontWeight.w400,
      height: 1.5,
      color: ScamoraColors.textSecondary,
    ),
    bodySmall: TextStyle(
      fontSize: 12,
      fontWeight: FontWeight.w500,
      height: 1.4,
      letterSpacing: 0.2,
      color: ScamoraColors.textMuted,
    ),
    labelLarge: TextStyle(
      fontSize: 15,
      fontWeight: FontWeight.w600,
      height: 1.2,
      letterSpacing: 0.3,
      color: ScamoraColors.white,
    ),
  );
}

/// Material 3 ThemeData builder for Scamora.
class ScamoraTheme {
  ScamoraTheme._();

  static ThemeData get darkTheme {
    const colorScheme = ColorScheme(
      brightness: Brightness.dark,
      primary: ScamoraColors.emeraldGreen,
      onPrimary: ScamoraColors.midnightBlack,
      secondary: ScamoraColors.electricBlue,
      onSecondary: ScamoraColors.white,
      tertiary: ScamoraColors.neonCyan,
      onTertiary: ScamoraColors.midnightBlack,
      error: ScamoraColors.dangerRed,
      onError: ScamoraColors.midnightBlack,
      surface: ScamoraColors.deepNavy,
      onSurface: ScamoraColors.white,
      surfaceContainerHighest: ScamoraColors.surfaceElevated,
      outline: ScamoraColors.borderSubtle,
    );

    return ThemeData(
      useMaterial3: true,
      brightness: Brightness.dark,
      colorScheme: colorScheme,
      scaffoldBackgroundColor: ScamoraColors.midnightBlack,
      textTheme: ScamoraTypography.textTheme,
      appBarTheme: const AppBarTheme(
        backgroundColor: ScamoraColors.midnightBlack,
        foregroundColor: ScamoraColors.white,
        elevation: 0,
        centerTitle: false,
      ),
      cardTheme: CardThemeData(
        color: ScamoraColors.deepNavy,
        elevation: 0,
        margin: EdgeInsets.zero,
        shape: RoundedRectangleBorder(
          borderRadius: ScamoraRadius.card,
          side: const BorderSide(color: ScamoraColors.borderSubtle),
        ),
      ),
      elevatedButtonTheme: ElevatedButtonThemeData(
        style: ElevatedButton.styleFrom(
          backgroundColor: ScamoraColors.emeraldGreen,
          foregroundColor: ScamoraColors.midnightBlack,
          padding: const EdgeInsets.symmetric(
            horizontal: ScamoraSpacing.lg,
            vertical: ScamoraSpacing.md,
          ),
          shape: RoundedRectangleBorder(borderRadius: ScamoraRadius.button),
          textStyle: ScamoraTypography.textTheme.labelLarge,
        ),
      ),
      outlinedButtonTheme: OutlinedButtonThemeData(
        style: OutlinedButton.styleFrom(
          foregroundColor: ScamoraColors.skyBlue,
          side: const BorderSide(color: ScamoraColors.electricBlue),
          padding: const EdgeInsets.symmetric(
            horizontal: ScamoraSpacing.lg,
            vertical: ScamoraSpacing.md,
          ),
          shape: RoundedRectangleBorder(borderRadius: ScamoraRadius.button),
        ),
      ),
      inputDecorationTheme: InputDecorationTheme(
        filled: true,
        fillColor: ScamoraColors.deepNavy,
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
          borderSide: const BorderSide(color: ScamoraColors.neonCyan, width: 1.5),
        ),
      ),
    );
  }
}
