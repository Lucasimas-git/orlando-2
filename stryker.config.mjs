export default {
  testRunner: 'vitest',
  coverageAnalysis: 'perTest',
  mutate: ['src/js/menu.js', 'scripts/site-base.mjs'],
  reporters: ['clear-text', 'progress', 'html'],
  htmlReporter: {
    fileName: 'reports/mutation/index.html',
  },
  thresholds: {
    high: 80,
    low: 60,
    break: 55,
  },
};
