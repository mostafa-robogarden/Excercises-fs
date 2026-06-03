import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.pagination.app',
  appName: 'employee-pagination-exercise',
  webDir: 'dist/employee-pagination-exercise/browser',
  server: {
    androidScheme: 'http', // Allow HTTP requests on Android
    allowNavigation: ['192.168.100.43'], // Add your local IP here
    cleartext: true // Allow HTTP (non-HTTPS) traffic
  }
};

export default config;
