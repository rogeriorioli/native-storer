const mockNativeModules = require('react-native/Libraries/BatchedBridge/NativeModules');

// Ensure UIManager is an object on the mockNativeModules
if (!mockNativeModules.UIManager) {
  mockNativeModules.UIManager = {
    getViewManagerConfig: jest.fn(),
    customBubblingEventTypes: {},
    customDirectEventTypes: {},
    setLayoutAnimationEnabledExperimental: jest.fn(),
  };
}

// Ensure NativeUnimoduleProxy is mocked correctly
if (!mockNativeModules.NativeUnimoduleProxy) {
  mockNativeModules.NativeUnimoduleProxy = {
    viewManagersMetadata: {},
    modulesConstants: {},
    exportedMethods: {},
  };
} else if (!mockNativeModules.NativeUnimoduleProxy.viewManagersMetadata) {
  mockNativeModules.NativeUnimoduleProxy.viewManagersMetadata = {};
}

// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);

// Also set on global just in case
global.NativeModules = mockNativeModules;
