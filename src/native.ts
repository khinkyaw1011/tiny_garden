import { App } from '@capacitor/app'
import { Capacitor } from '@capacitor/core'
import { useGarden } from './game/store'

/** Extra behaviour for the Android app. Does nothing in a browser. */
export function setUpNativeApp(): void {
  if (!Capacitor.isNativePlatform()) return
  // The Back button closes what is open first: a dialog, then the plot, then the app.
  void App.addListener('backButton', () => {
    const dialogs = document.querySelectorAll('dialog[open]')
    const top = dialogs[dialogs.length - 1]
    if (top) top.dispatchEvent(new Event('cancel', { cancelable: true }))
    else if (useGarden.getState().selected !== null) useGarden.getState().select(null)
    else void App.minimizeApp()
  })
}
