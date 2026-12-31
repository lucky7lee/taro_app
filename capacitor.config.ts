import type { CapacitorConfig } from '@capacitor/cli'

const config: CapacitorConfig = {
  appId: 'com.arcanaatelier.taro',
  appName: '별빛 타로',
  webDir: 'dist',
  backgroundColor: '#090b16',
  android: {
    allowMixedContent: false,
    captureInput: true,
    webContentsDebuggingEnabled: false,
  },
}

export default config
