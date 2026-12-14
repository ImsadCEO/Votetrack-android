import { App } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';

if (Capacitor.isNativePlatform()) {
  document.body.classList.add('capacitor-native');
  App.addListener('backButton', ({ canGoBack } = {}) => {
    try {
      const handled = typeof window.VTAndroidBack === 'function'
        ? window.VTAndroidBack()
        : false;
      if (handled === false) {
        if (canGoBack) window.history.back();
        else App.exitApp();
      }
    } catch (_) {
      App.exitApp();
    }
  });
}
