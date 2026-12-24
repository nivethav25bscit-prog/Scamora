# Changelog

All notable commit-by-commit progressions for this project are documented in this file (most recent first).

---

## [8ed1445] - 2026-12-24 15:09:45 IST

- **Progression**: `8903fa5` --> `ecf8f09` --> `8ed1445`
- **Old Commit Hash**: `8903fa5`
- **New Commit Hash**: `8ed1445`
- **Timestamp (IST)**: `2026-12-24 15:09:45 IST`
- **Commit Message**: `Complete Scamora testing and final polish.`

### Progression Summary
Created `Source-Code/app.json` for Expo Android/web builds (`com.scamora.app`, edge-to-edge, dark status bar, notification permissions) and updated `Source-Code/package.json` entry/scripts.
Fixed relative `.js` imports in `scamCategories.js` and `search.js` for clean ESM compatibility.
Added `Source-Code/tests/scamora.test.mjs` and verified 7/7 tests pass across theme, validation, categories, quiz bank, search, translations, and screen files.

### Keylogger Report
No `.log` files were present in `setup/keylogger/Windows/logs/` (only `.gitkeep` exists).
The keylogger was not active during this session, so no keystroke comparison is available for commit `8ed1445`.

---

## [8903fa5] - 2026-12-24 15:06:40 IST

- **Progression**: `ed71ced` --> `2c96b99` --> `8903fa5`
- **Old Commit Hash**: `ed71ced`
- **New Commit Hash**: `8903fa5`
- **Timestamp (IST)**: `2026-12-24 15:06:40 IST`
- **Commit Message**: `Polish Scamora Interface.`

### Progression Summary
Created `Source-Code/src/utils/notifications.js` and `Source-Code/src/components/AnimatedFadeIn.js` for optional daily scam-awareness reminders and reduce-motion-safe fade animations.
Added a Daily Safety Reminders toggle in `ProfileScreen.js`, pulsing animation in `LoadingScreen.js`, and accessibility semantics across `ScamoraButton.js` and `ScamoraInput.js`.
Polished responsive centering and empty-state actions on `HomeScreen.js` and `BookmarksScreen.js`, and added `expo-notifications` to `package.json`.

### Keylogger Report
No `.log` files were present in `setup/keylogger/Windows/logs/` (only `.gitkeep` exists).
The keylogger was not active during this session, so no keystroke comparison is available for commit `8903fa5`.

---

## [ed71ced] - 2026-12-24 15:02:20 IST

- **Progression**: `1bdee59` --> `9e3c043` --> `ed71ced`
- **Old Commit Hash**: `1bdee59`
- **New Commit Hash**: `ed71ced`
- **Timestamp (IST)**: `2026-12-24 15:02:20 IST`
- **Commit Message**: `Add search and multilingual support.`

### Progression Summary
Created `Source-Code/src/i18n/translations.js` and `Source-Code/src/context/LanguageContext.js` adding English, Tamil, and Hindi translations persisted via `AsyncStorage`.
Created `Source-Code/src/utils/search.js` to search across both scam categories and educational resources simultaneously.
Wired `LanguageProvider` into `App.js` and added language switchers and unified search results to `HomeScreen.js` and `ProfileScreen.js`.

### Keylogger Report
No `.log` files were present in `setup/keylogger/Windows/logs/` (only `.gitkeep` exists).
The keylogger was not active during this session, so no keystroke comparison is available for commit `ed71ced`.

---

## [1bdee59] - 2026-12-24 14:55:25 IST

- **Progression**: `9f5eefa` --> `dbd6db4` --> `1bdee59`
- **Old Commit Hash**: `9f5eefa`
- **New Commit Hash**: `1bdee59`
- **Timestamp (IST)**: `2026-12-24 14:55:25 IST`
- **Commit Message**: `Add learning progress.`

### Progression Summary
Created `Source-Code/src/context/ProgressContext.js` to persist completed topics, quiz attempts, best/last scores, and completion percentages via `AsyncStorage`.
Added a `Your Learning Progress` card with visual progress bars and completion percentages to `Source-Code/src/screens/HomeScreen.js`.
Wired topic completion toggling into `ScamDetailsScreen.js`, quiz result recording into `QuizScreen.js`, and live progress stats into `ProfileScreen.js` and `App.js`.

### Keylogger Report
No `.log` files were present in `setup/keylogger/Windows/logs/` (only `.gitkeep` exists).
The keylogger was not active during this session, so no keystroke comparison is available for commit `1bdee59`.

---

## [9f5eefa] - 2026-12-24 14:51:00 IST

- **Progression**: `974d9ee` --> `43a6db1` --> `9f5eefa`
- **Old Commit Hash**: `974d9ee`
- **New Commit Hash**: `9f5eefa`
- **Timestamp (IST)**: `2026-12-24 14:51:00 IST`
- **Commit Message**: `Create user profile.`

### Progression Summary
Created `Source-Code/src/screens/ProfileScreen.js` displaying user name, email, learning statistics, quiz scores, bookmarked content preview, inline profile editing, and logout.
Added `updateProfile` to `Source-Code/src/context/AuthContext.js` and persisted quiz attempt/score stats in `Source-Code/src/screens/QuizScreen.js`.
Registered the `Profile` route in `Source-Code/src/navigation/AppStack.js` and added a Profile header button on `Source-Code/src/screens/HomeScreen.js`.

### Keylogger Report
No `.log` files were present in `setup/keylogger/Windows/logs/` (only `.gitkeep` exists).
The keylogger was not active during this session, so no keystroke comparison is available for commit `9f5eefa`.

---

## [974d9ee] - 2026-12-24 14:47:10 IST

- **Progression**: `c0c066c` --> `7825154` --> `974d9ee`
- **Old Commit Hash**: `c0c066c`
- **New Commit Hash**: `974d9ee`
- **Timestamp (IST)**: `2026-12-24 14:47:10 IST`
- **Commit Message**: `Implement bookmarks.`

### Progression Summary
Created `Source-Code/src/context/BookmarksContext.js` to persist bookmarked scam categories, safety tips, and educational articles using `AsyncStorage` (`@scamora_bookmarks`).
Created `Source-Code/src/screens/BookmarksScreen.js` with category/tip/article filter tabs, tap-to-view navigation, and remove/clear actions.
Wired bookmark toggles into `ScamCategoryCard.js`, `ScamDetailsScreen.js`, `HomeScreen.js`, `RightsScreen.js`, `ResourcesScreen.js`, `App.js`, and `AppStack.js`.

### Keylogger Report
No `.log` files were present in `setup/keylogger/Windows/logs/` (only `.gitkeep` exists).
The keylogger was not active during this session, so no keystroke comparison is available for commit `974d9ee`.

---

## [c0c066c] - 2026-12-24 14:42:35 IST

- **Progression**: `73a5212` --> `8848ad4` --> `c0c066c`
- **Old Commit Hash**: `73a5212`
- **New Commit Hash**: `c0c066c`
- **Timestamp (IST)**: `2026-12-24 14:42:35 IST`
- **Commit Message**: `Add safety resources`

### Progression Summary
Created `Source-Code/src/screens/ResourcesScreen.js` organized into Official Reporting Portals, Cybersecurity Awareness Hubs, and Essential Safety Guidelines with tappable links.
Registered the `Resources` route in `Source-Code/src/navigation/AppStack.js` and added a Trusted Safety Resources shortcut card on `Source-Code/src/screens/HomeScreen.js`.

### Keylogger Report
No `.log` files were present in `setup/keylogger/Windows/logs/` (only `.gitkeep` exists).
The keylogger was not active during this session, so no keystroke comparison is available for commit `c0c066c`.

---

## [73a5212] - 2026-12-24 14:34:00 IST

- **Progression**: `03f29b8` --> `6184be4` --> `73a5212`
- **Old Commit Hash**: `03f29b8`
- **New Commit Hash**: `73a5212`
- **Timestamp (IST)**: `2026-12-24 14:34:00 IST`
- **Commit Message**: `Add emergency assistance.`

### Progression Summary
Created `Source-Code/src/screens/EmergencyScreen.js` with emergency response guidance for suspected financial fraud, account compromise, and identity theft.
Included India's National Cybercrime Helpline (`1930`) with tap-to-call support, the official `cybercrime.gov.in` reporting portal link, and an evidence preservation checklist.
Registered the `Emergency` route in `Source-Code/src/navigation/AppStack.js` and connected the dashboard Emergency Help button in `Source-Code/src/screens/HomeScreen.js`.

### Keylogger Report
No `.log` files were present in `setup/keylogger/Windows/logs/` (only `.gitkeep` exists).
The keylogger was not active during this session, so no keystroke comparison is available for commit `73a5212`.

---

## [03f29b8] - 2026-12-24 13:22:30 IST

- **Progression**: `6295b03` --> `be69c2c` --> `03f29b8`
- **Old Commit Hash**: `6295b03`
- **New Commit Hash**: `03f29b8`
- **Timestamp (IST)**: `2026-12-24 13:22:30 IST`
- **Commit Message**: `Create suspicious message checker.`

### Progression Summary
Created `Source-Code/src/screens/MessageCheckerScreen.js` allowing users to paste suspicious SMS messages, emails, or links for rule-based warning analysis.
Displayed matched risk indicators, a Low/Moderate/High risk badge, and a clear limitation notice explaining that results cannot guarantee scam detection.
Registered the `MessageChecker` route in `Source-Code/src/navigation/AppStack.js` and added a Suspicious Message Checker shortcut on `Source-Code/src/screens/HomeScreen.js`.

### Keylogger Report
No `.log` files were present in `setup/keylogger/Windows/logs/` (only `.gitkeep` exists).
The keylogger was not active during this session, so no keystroke comparison is available for commit `03f29b8`.

---

## [6295b03] - 2026-12-24 13:11:10 IST

- **Progression**: `414b314` --> `2e37880` --> `6295b03`
- **Old Commit Hash**: `414b314`
- **New Commit Hash**: `6295b03`
- **Timestamp (IST)**: `2026-12-24 13:11:10 IST`
- **Commit Message**: `Add Real-life scam examples.`

### Progression Summary
Created `Source-Code/src/screens/ScamExamplesScreen.js` with filterable examples of fraudulent messages, fake job offers, suspicious links, and payment requests.
Included sample scam messages, clearly itemized warning signs, and safe action takeaways for each example.
Registered the `ScamExamples` route in `Source-Code/src/navigation/AppStack.js` and added a Real-Life Scam Examples shortcut card on `Source-Code/src/screens/HomeScreen.js`.

### Keylogger Report
No `.log` files were present in `setup/keylogger/Windows/logs/` (only `.gitkeep` exists).
The keylogger was not active during this session, so no keystroke comparison is available for commit `6295b03`.

---

## [414b314] - 2026-12-24 13:08:10 IST

- **Progression**: `c776204` --> `ee79b48` --> `414b314`
- **Old Commit Hash**: `c776204`
- **New Commit Hash**: `414b314`
- **Timestamp (IST)**: `2026-12-24 13:08:10 IST`
- **Commit Message**: `implement interactive quiz.`

### Progression Summary
Created `Source-Code/src/screens/QuizScreen.js` with multiple-choice options, progress bar, live score tracking, immediate answer explanations, Next/Results navigation, and a final result screen with Retry.
Registered the `Quiz` route in `Source-Code/src/navigation/AppStack.js` and added a Scam Awareness Quiz shortcut card on `Source-Code/src/screens/HomeScreen.js`.

### Keylogger Report
No `.log` files were present in `setup/keylogger/Windows/logs/` (only `.gitkeep` exists).
The keylogger was not active during this session, so no keystroke comparison is available for commit `414b314`.

---

## [c776204] - 2026-12-24 13:05:00 IST

- **Progression**: `1bd7184` --> `e56c1e1` --> `c776204`
- **Old Commit Hash**: `1bd7184`
- **New Commit Hash**: `c776204`
- **Timestamp (IST)**: `2026-12-24 13:05:00 IST`
- **Commit Message**: `Add quiz question data.`

### Progression Summary
Created `Source-Code/src/data/quizQuestions.js` with 20 scam-awareness quiz questions covering UPI Fraud, Phishing, Fake Jobs, OTP Theft, and Online Shopping Scams.
Included four multiple-choice options, `correctIndex`, and a clear educational explanation for each question.

### Keylogger Report
No `.log` files were present in `setup/keylogger/Windows/logs/` (only `.gitkeep` exists).
The keylogger was not active during this session, so no keystroke comparison is available for commit `c776204`.

---

## [1bd7184] - 2026-12-24 13:01:20 IST

- **Progression**: `867272b` --> `45edc97` --> `1bd7184`
- **Old Commit Hash**: `867272b`
- **New Commit Hash**: `1bd7184`
- **Timestamp (IST)**: `2026-12-24 13:01:20 IST`
- **Commit Message**: `Add rights and responsibilites.`

### Progression Summary
Created `Source-Code/src/screens/RightsScreen.js` covering basic digital safety rights, privacy responsibilities, safe online practices, and numbered steps to take when encountering a scam.
Registered the `Rights` route in `Source-Code/src/navigation/AppStack.js` and added a Rights & Responsibilities shortcut card on `Source-Code/src/screens/HomeScreen.js`.

### Keylogger Report
No `.log` files were present in `setup/keylogger/Windows/logs/` (only `.gitkeep` exists).
The keylogger was not active during this session, so no keystroke comparison is available for commit `1bd7184`.

---

## [867272b] - 2026-12-24 12:58:20 IST

- **Progression**: `5f07e7f` --> `e408b2f` --> `867272b`
- **Old Commit Hash**: `5f07e7f`
- **New Commit Hash**: `867272b`
- **Timestamp (IST)**: `2026-12-24 12:58:20 IST`
- **Commit Message**: `Add scam details.`

### Progression Summary
Created `Source-Code/src/screens/ScamDetailsScreen.js` dynamically rendering each scam's meaning, how it works, common warning signs, prevention methods, practical example, and legal rights.
Enriched all 9 categories in `Source-Code/src/data/scamCategories.js` with full structured content for each section.
Updated `Source-Code/src/navigation/AppStack.js` and `Source-Code/src/screens/HomeScreen.js` to route to `ScamDetails`, and removed the earlier `ScamDetailScreen.js` stub.

### Keylogger Report
No `.log` files were present in `setup/keylogger/Windows/logs/` (only `.gitkeep` exists).
The keylogger was not active during this session, so no keystroke comparison is available for commit `867272b`.

---

## [5f07e7f] - 2026-12-24 12:55:35 IST

- **Progression**: `ddb6998` --> `edf449e` --> `5f07e7f`
- **Old Commit Hash**: `ddb6998`
- **New Commit Hash**: `5f07e7f`
- **Timestamp (IST)**: `2026-12-24 12:55:35 IST`
- **Commit Message**: `Create scam category cards.`

### Progression Summary
Created reusable `Source-Code/src/components/ScamCategoryCard.js` with category icons, risk-level pills, descriptions, and detail navigation triggers.
Updated `Source-Code/src/screens/HomeScreen.js` to render all 9 scam categories via `FlatList` with live search filtering.
Created `Source-Code/src/screens/ScamDetailScreen.js` and registered the `ScamDetail` route in `Source-Code/src/navigation/AppStack.js`.

### Keylogger Report
No `.log` files were present in `setup/keylogger/Windows/logs/` (only `.gitkeep` exists).
The keylogger was not active during this session, so no keystroke comparison is available for commit `5f07e7f`.

---

## [ddb6998] - 2026-12-24 12:53:00 IST

- **Progression**: `cb404aa` --> `ec95e28` --> `ddb6998`
- **Old Commit Hash**: `cb404aa`
- **New Commit Hash**: `ddb6998`
- **Timestamp (IST)**: `2026-12-24 12:53:00 IST`
- **Commit Message**: `Add scam categories.`

### Progression Summary
Created `Source-Code/src/data/scamCategories.js` containing structured scam awareness data for Online Shopping, UPI, Phishing, Job, Investment, Lottery, Social Media, Banking, and Identity Theft scams.
Included titles, descriptions, icons, warning levels (`Critical`, `High`, `Moderate`), theme warning colors, examples, and legal tips for each category.

### Keylogger Report
No `.log` files were present in `setup/keylogger/Windows/logs/` (only `.gitkeep` exists).
The keylogger was not active during this session, so no keystroke comparison is available for commit `ddb6998`.

---

## [cb404aa] - 2026-12-24 12:49:45 IST

- **Progression**: `6155ed0` --> `1974f15` --> `cb404aa`
- **Old Commit Hash**: `6155ed0`
- **New Commit Hash**: `cb404aa`
- **Timestamp (IST)**: `2026-12-24 12:49:45 IST`
- **Commit Message**: `Create dashboard.`

### Progression Summary
Updated `Source-Code/src/screens/HomeScreen.js` to build the Scamora Dashboard using the official cybersecurity dark theme.
Added a personalized welcome header with Sign Out, a live-filtering search bar, scam awareness statistics cards, and a daily safety tip card.
Added a 2-column category shortcuts grid (Definitions, Your Rights, Responsibilities, Scam Examples, Concept Quiz, Quick Reference) and an Emergency Help button.

### Keylogger Report
No `.log` files were present in `setup/keylogger/Windows/logs/` (only `.gitkeep` exists).
The keylogger was not active during this session, so no keystroke comparison is available for commit `cb404aa`.

---

## [6155ed0] - 2026-12-24 12:46:35 IST

- **Progression**: `36d9628` --> `576486f` --> `6155ed0`
- **Old Commit Hash**: `36d9628`
- **New Commit Hash**: `6155ed0`
- **Timestamp (IST)**: `2026-12-24 12:46:35 IST`
- **Commit Message**: `Add persistant login.`

### Progression Summary
Created `Source-Code/src/screens/LoadingScreen.js` with the Scamora shield emblem, wordmark, and neon cyan indicator while restoring the user session.
Updated `Source-Code/src/navigation/RootNavigator.js` to display `LoadingScreen` during startup and route automatically to `AppStack` or `AuthStack`.
Enhanced `Source-Code/src/context/AuthContext.js` to validate the saved `@scamora_session` payload on startup.

### Keylogger Report
No `.log` files were present in `setup/keylogger/Windows/logs/` (only `.gitkeep` exists).
The keylogger was not active during this session, so no keystroke comparison is available for commit `6155ed0`.

---

## [36d9628] - 2026-12-24 12:43:20 IST

- **Progression**: `e4ffb96` --> `1283ccb` --> `36d9628`
- **Old Commit Hash**: `e4ffb96`
- **New Commit Hash**: `36d9628`
- **Timestamp (IST)**: `2026-12-24 12:43:20 IST`
- **Commit Message**: `Implement local authentication`

### Progression Summary
Created `Source-Code/src/context/AuthContext.js` providing `register`, `login`, and `logout` functions backed by `AsyncStorage` (`@scamora_users` and `@scamora_session`).
Handled duplicate email accounts, missing accounts, incorrect passwords, and storage/registration errors with descriptive error messages.
Wired `AuthProvider` and `useAuth` into `App.js`, `RootNavigator.js`, `AuthStack.js`, `AppStack.js`, `LoginScreen.js`, `RegisterScreen.js`, and `HomeScreen.js`.

### Keylogger Report
No `.log` files were present in `setup/keylogger/Windows/logs/` (only `.gitkeep` exists).
The keylogger was not active during this session, so no keystroke comparison is available for commit `36d9628`.

---

## [e4ffb96] - 2026-12-24 12:36:45 IST

- **Progression**: `cdc94bf` --> `9bbf50b` --> `e4ffb96`
- **Old Commit Hash**: `cdc94bf`
- **New Commit Hash**: `e4ffb96`
- **Timestamp (IST)**: `2026-12-24 12:36:45 IST`
- **Commit Message**: `Add form validation`

### Progression Summary
Added shared input and button components plus `LoginScreen` and `RegisterScreen` in both Flutter Dart (`Source-Code/lib/`) and React Native/Expo (`Source-Code/src/`).
Configured `AuthStack` (`Welcome`, `Login`, `Register`), `AppStack` (`Home`), `RootNavigator`, and `App.js` with all navigation links wired between screens.
Created `Source-Code/src/utils/validation.js` to validate name, email, password, matching confirm password, and Terms acceptance, displaying inline errors and blocking invalid submissions.

### Keylogger Report
No `.log` files were present in `setup/keylogger/Windows/logs/` (only `.gitkeep` exists).
The keylogger was not active during this session, so no keystroke comparison is available for commit `e4ffb96`.

---

## [cdc94bf] - 2026-12-24 12:21:30 IST

- **Progression**: `23b7b94` --> `59d7a02` --> `cdc94bf`
- **Old Commit Hash**: `23b7b94`
- **New Commit Hash**: `cdc94bf`
- **Timestamp (IST)**: `2026-12-24 12:21:30 IST`
- **Commit Message**: `Create welcome screen`

### Progression Summary
Created `Source-Code/lib/screens/welcome_screen.dart` implementing the futuristic dark `WelcomeScreen` using `ScamoraColors`, `ScamoraSpacing`, `ScamoraRadius`, and `ScamoraShadows`.
Added a custom-drawn cybersecurity shield illustration with radar rings, orbiting neon cyan nodes, and an inner lock emblem.
Included the SCAMORA gradient wordmark, the tagline "Stay Alert. Stay Safe. Stop Scams.", and Login / Register action buttons.

### Keylogger Report
No `.log` files were present in `setup/keylogger/Windows/logs/` (only `.gitkeep` exists).
The keylogger was not active during this session, so no keystroke comparison is available for commit `cdc94bf`.

---

## [23b7b94] - 2026-12-24 12:15:30 IST

- **Progression**: `0bc95d4` --> `23b7b94`
- **Old Commit Hash**: `0bc95d4`
- **New Commit Hash**: `23b7b94`
- **Timestamp (IST)**: `2026-12-24 12:15:30 IST`
- **Commit Message**: `Create Scamora theme`

### Progression Summary
Added the official Scamora theme in both JavaScript (`Source-Code/src/theme/theme.js`) and Flutter Dart (`Source-Code/lib/theme/app_theme.dart`).
Included the full Scamora color palette: Midnight Black, Deep Navy, Emerald Green, Electric Blue, Neon Cyan, Sky Blue, White, Warning Yellow, and Danger Red.
Defined typography scales, spacing tokens, border radius presets, and shadow/glow styles, plus a Material 3 `ThemeData` builder for Flutter.

### Keylogger Report
No `.log` files were present in `setup/keylogger/Windows/logs/` (only `.gitkeep` exists).
The keylogger was not active during this session, so no keystroke comparison is available for commit `23b7b94`.

---

## [a2b4a70] - 2026-12-10 23:51:22 IST

- **Progression**: `a46535e` --> `57bde24` --> `a2b4a70`
- **Old Commit Hash**: `a46535e`
- **New Commit Hash**: `a2b4a70`
- **Timestamp (IST)**: `2026-12-10 23:51:22 IST`
- **Commit Message**: `chore(template): single-copy agent layout and 5-step build prompt`

### Progression Summary
Removed the duplicate root .agents/, keylogger/ and .opencode/commands copies so setup/ is the single home for the agent.
Added a root opencode.json that registers the nested skill, loads setup/AGENTS.md and defines /commit from setup/COMMIT_COMMAND.md.
Renamed the app folder SRC/ to Source-Code/ and rewrote PROMPT.md as a five-step build plan with commit checkpoints, screenshots, APK and AAB output.
Deleted the 53.63 MB apk/app-release.apk artifact and repointed setup docs, SKILL.md and update_changelog.py to setup/ paths.

### Keylogger Report
setup/keylogger/Windows/logs/2026-12-10__22-20-26.log (6.8 KB) covers this session in VS Code on application-02.
It records the OpenCode chat asking which files matter, the request to stop duplicating the agent, and the SRC to Source-Code rename.
It also shows edits to PROMPT.md, README.md and COMMIT_COMMAND.md, plus typing /commit.
A newer log, 2026-12-10__23-00-00.log, is empty, and no root keylogger/ logs exist because that folder was removed.

---

## [a46535e] - 2026-12-10 22:34:40 IST

- **Progression**: `None (Initial Commit)` --> `a46535e`
- **Old Commit Hash**: `None (Initial Commit)`
- **New Commit Hash**: `a46535e`
- **Timestamp (IST)**: `2026-12-10 22:34:40 IST`
- **Commit Message**: `first commit on the opencode`

### Progression Summary
Added the commit-progression-changelog-builder skill and the /commit slash command.
Documented the mandatory two-commit changelog workflow in AGENTS.md and PROMPT.md.
Promoted the keylogger to keylogger/ with logs/.gitkeep tracked and binaries/logs ignored.
Captured the initial project template (docs, assets, APK) in the repository's first commit.

### Keylogger Report
keylogger/Windows/logs/ contains only .gitkeep; no promoted-keylogger .log exists for this session.
The active keylogger is klog_main.exe (pid 11636) running from setup/keylogger/Windows/, writing to setup logs.
Its newest log, 2026-12-10__22-20-26.log, records the VS Code edits and git add/commit typing behind this commit.
No root-path keylog matched this commit; start the promoted keylogger/Windows copy to populate that folder.

---
