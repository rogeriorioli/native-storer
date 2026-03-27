const expoPreset = require('jest-expo/jest-preset');

module.exports = {
  ...expoPreset,
  setupFiles: (expoPreset.setupFiles || []).flatMap(file => 
    file.includes('react-native/jest/setup.js') 
      ? [file, '<rootDir>/jest.setup.js'] 
      : [file]
  ),
  setupFilesAfterEnv: ['@testing-library/jest-native/extend-expect'],
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?)|expo(nent)?|@expo(nent)?/.*|@expo-google-fonts/.*|react-navigation|@react-navigation/.*|@unimodules/.*|unimodules|sentry-expo|native-base|react-native-svg)',
  ],
  moduleNameMapper: {
    '\\.svg': '<rootDir>/__mocks__/svgMock.js',
    '^expo-modules-core/src/.*$': '<rootDir>/__mocks__/expoRefsMock.js',
  },
};
