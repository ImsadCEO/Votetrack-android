import { App } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';
import { Share } from '@capacitor/share';
import { Network } from '@capacitor/network';
import { NativeBiometric } from '@capgo/capacitor-native-biometric';

const BIO_SERVER = 'votetrackforsufi.com';
const NativeBridge = {
  isNative: Capacitor.isNativePlatform(),
  exitApp() { if (Capacitor.isNativePlatform()) App.exitApp(); },
  async share(payload = {}) {
    if (!Capacitor.isNativePlatform()) throw new Error('Native share is only available in the Android app.');
    return Share.share({
      title: payload.title || 'VoteTrack For Sufi',
      text: payload.text || '',
      url: payload.url || undefined,
      dialogTitle: 'Share with'
    });
  },
  async isBiometricAvailable() {
    if (!Capacitor.isNativePlatform()) return false;
    const result = await NativeBiometric.isAvailable({ useFallback: false });
    return !!result.isAvailable;
  },
  async hasCredentials() {
    if (!Capacitor.isNativePlatform()) return false;
    const result = await NativeBiometric.isCredentialsSaved({ server: BIO_SERVER });
    return !!result.isSaved;
  },
  async saveCredentials(username, password) {
    if (!Capacitor.isNativePlatform()) throw new Error('Native biometric storage is unavailable.');
    if (!username || !password) throw new Error('Missing login credentials.');
    await NativeBiometric.setCredentials({
      server: BIO_SERVER,
      username,
      password,
      accessControl: 1,
      authValidityDuration: 0,
      title: 'Verifying fingerprint',
      subtitle: 'Scan your fingerprint',
      description: 'Verify your identity to enable fingerprint login.',
      negativeButtonText: 'Use password'
    });
  },
  async getCredentials() {
    if (!Capacitor.isNativePlatform()) throw new Error('Native biometric storage is unavailable.');
    return NativeBiometric.getSecureCredentials({
      server: BIO_SERVER,
      title: 'Verifying fingerprint',
      subtitle: 'Scan your fingerprint',
      description: 'Scan your fingerprint to sign in to VoteTrack For Sufi.',
      negativeButtonText: 'Use password',
      maxAttempts: 3
    });
  },
  async deleteCredentials() {
    if (!Capacitor.isNativePlatform()) return;
    await NativeBiometric.deleteCredentials({ server: BIO_SERVER });
  }
};
window.VTNativeBridge = NativeBridge;
if (Capacitor.isNativePlatform()) {
  Network.getStatus().then(status => window.VTSetOnlineStatus?.(!!status.connected)).catch(() => {});
  Network.addListener('networkStatusChange', status => {
    window.VTSetOnlineStatus?.(!!status.connected);
  });
}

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
