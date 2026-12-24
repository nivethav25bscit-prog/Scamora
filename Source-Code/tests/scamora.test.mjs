import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

import {
  borderRadius,
  colors,
  shadows,
  spacing,
  typography,
} from '../src/theme/theme.js';
import {
  validateConfirmPassword,
  validateEmail,
  validateLoginForm,
  validateName,
  validatePassword,
  validateRegisterForm,
} from '../src/utils/validation.js';
import scamCategories from '../src/data/scamCategories.js';
import quizQuestions from '../src/data/quizQuestions.js';
import translations, { LANGUAGES } from '../src/i18n/translations.js';
import {
  EDUCATIONAL_RESOURCES,
  searchCategoriesAndResources,
} from '../src/utils/search.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SRC_ROOT = path.resolve(__dirname, '..');

test('Official Scamora color palette and theme tokens are complete', () => {
  assert.equal(colors.midnightBlack, '#05090D');
  assert.equal(colors.deepNavy, '#061B2B');
  assert.equal(colors.emeraldGreen, '#00C98B');
  assert.equal(colors.electricBlue, '#087BC2');
  assert.equal(colors.neonCyan, '#19D9F2');
  assert.equal(colors.skyBlue, '#69CFFF');
  assert.equal(colors.white, '#FFFFFF');
  assert.equal(colors.warningYellow, '#FFD54F');
  assert.equal(colors.dangerRed, '#FF647C');

  assert.ok(typography.fontSize.md > 0);
  assert.ok(spacing.md > 0);
  assert.ok(borderRadius.lg > 0);
  assert.ok(shadows.cyanGlow);
});

test('Form validation rejects invalid inputs and accepts valid forms', () => {
  assert.ok(validateName('') !== '');
  assert.equal(validateName('Asha'), '');

  assert.ok(validateEmail('not-an-email') !== '');
  assert.equal(validateEmail('user@scamora.org'), '');

  assert.ok(validatePassword('123') !== '');
  assert.equal(validatePassword('secure123'), '');

  assert.ok(validateConfirmPassword('abc123', 'xyz123') !== '');
  assert.equal(validateConfirmPassword('abc123', 'abc123'), '');

  const badLogin = validateLoginForm({ email: 'bad', password: '12' });
  assert.equal(badLogin.isValid, false);
  assert.ok(badLogin.errors.email && badLogin.errors.password);

  const goodRegister = validateRegisterForm({
    name: 'Asha Kumar',
    email: 'asha@example.com',
    password: 'password123',
    confirmPassword: 'password123',
    acceptedTerms: true,
  });
  assert.equal(goodRegister.isValid, true);
  assert.deepEqual(goodRegister.errors, {});
});

test('Scam categories include all 9 required categories with detail sections', () => {
  assert.equal(scamCategories.length, 9);
  for (const cat of scamCategories) {
    assert.ok(cat.id);
    assert.ok(cat.title);
    assert.ok(cat.description);
    assert.ok(cat.icon);
    assert.ok(cat.warningLevel);
    assert.ok(cat.meaning);
    assert.ok(Array.isArray(cat.howItWorks) && cat.howItWorks.length >= 2);
    assert.ok(Array.isArray(cat.warningSigns) && cat.warningSigns.length >= 2);
    assert.ok(
      Array.isArray(cat.preventionMethods) && cat.preventionMethods.length >= 2
    );
    assert.ok(cat.practicalExample);
  }
});

test('Quiz question bank has at least 20 valid multiple-choice questions', () => {
  assert.ok(quizQuestions.length >= 20);
  for (const q of quizQuestions) {
    assert.ok(q.id);
    assert.ok(q.category);
    assert.ok(q.question);
    assert.equal(q.options.length, 4);
    assert.ok(q.correctIndex >= 0 && q.correctIndex <= 3);
    assert.ok(q.explanation);
  }
});

test('Search filters both scam categories and educational resources', () => {
  const empty = searchCategoriesAndResources('');
  assert.equal(empty.categories.length, 9);
  assert.equal(empty.resources.length, 0);

  const upiResults = searchCategoriesAndResources('UPI');
  assert.ok(upiResults.categories.some((c) => c.id === 'upi'));
  assert.ok(upiResults.resources.length >= 1);

  const helplineResults = searchCategoriesAndResources('1930');
  assert.ok(helplineResults.resources.some((r) => r.route === 'Emergency'));
  assert.ok(EDUCATIONAL_RESOURCES.length >= 5);
});

test('Multilingual translations support English, Tamil, and Hindi with key parity', () => {
  const codes = LANGUAGES.map((l) => l.code);
  assert.deepEqual(codes, ['en', 'ta', 'hi']);

  const enKeys = Object.keys(translations.en).sort();
  assert.deepEqual(Object.keys(translations.ta).sort(), enKeys);
  assert.deepEqual(Object.keys(translations.hi).sort(), enKeys);
});

test('Expo app.json and navigation screens exist', () => {
  const appJsonPath = path.join(SRC_ROOT, 'app.json');
  const appJson = JSON.parse(fs.readFileSync(appJsonPath, 'utf8'));
  assert.equal(appJson.expo.name, 'Scamora');
  assert.equal(appJson.expo.android.package, 'com.scamora.app');

  const requiredScreens = [
    'WelcomeScreen.js',
    'LoginScreen.js',
    'RegisterScreen.js',
    'LoadingScreen.js',
    'HomeScreen.js',
    'ScamDetailsScreen.js',
    'RightsScreen.js',
    'QuizScreen.js',
    'ScamExamplesScreen.js',
    'MessageCheckerScreen.js',
    'EmergencyScreen.js',
    'ResourcesScreen.js',
    'BookmarksScreen.js',
    'ProfileScreen.js',
  ];

  for (const file of requiredScreens) {
    assert.ok(
      fs.existsSync(path.join(SRC_ROOT, 'src', 'screens', file)),
      `Missing screen: ${file}`
    );
  }
});
