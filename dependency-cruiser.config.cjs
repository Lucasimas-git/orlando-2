module.exports = {
  forbidden: [
    {
      name: 'no-circular',
      severity: 'error',
      from: {},
      to: { circular: true },
    },
    {
      name: 'no-unresolved',
      severity: 'error',
      from: {},
      to: { couldNotResolve: true },
    },
    {
      name: 'features-do-not-import-bootstrap',
      severity: 'error',
      from: { path: '^src/js/(?!main\\.js$)' },
      to: { path: '^src/js/main\\.js$' },
    },
  ],
  options: {
    doNotFollow: {
      path: 'node_modules',
    },
  },
};
