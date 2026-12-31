import type { CapacitorConfig } from '@capacitor/cli'

/** The Android app: the built game from dist/ inside a native window. */
const config: CapacitorConfig = {
  appId: 'com.tinygarden.app',
  appName: 'Tiny Garden',
  webDir: 'dist',
  backgroundColor: '#cfeaf5',
  // The garden is light, so the clock and battery need dark icons.
  plugins: { SystemBars: { style: 'LIGHT', initialViewportFitValueHint: 'cover' } },
}

export default config
