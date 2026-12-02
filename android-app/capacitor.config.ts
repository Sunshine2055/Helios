import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.helios.assistant',
  appName: 'HELIOS',
  webDir: 'www',
  android: {
    allowMixedContent: false
  }
};

export default config;
