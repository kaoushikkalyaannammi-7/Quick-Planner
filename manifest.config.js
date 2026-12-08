
import { defineManifest } from '@crxjs/vite-plugin'

export default defineManifest({
  manifest_version: 3,

  name: 'Quick Planner',
  version: '1.0.0',
  description:
    'A simple and efficient planning tool for your daily tasks with reminders.',

  icons: {
    '16': 'icons/icon16.png',
    '32': 'icons/icon32.png',
    '48': 'icons/icon48.png',
    '128': 'icons/icon128.png',
  },

  action: {
    default_popup: 'index.html',
    default_title: 'Quick Planner',
    default_icon: {
      '16': 'icons/icon16.png',
      '32': 'icons/icon32.png',
    },
  },

  permissions: [
    'storage',
    'alarms',
    'notifications',
  ],

  background: {
    service_worker: 'src/background.js',
    type: 'module',
  },
})
