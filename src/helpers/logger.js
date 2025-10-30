import { debug } from '@/config/config.js';

export const logger = {
    log(...args) {
      if (debug.enabled) {
        console.log(...args);
      }
    },
    
    warn(...args) {
      if (debug.enabled) {
        console.warn(...args);
      }
    },
    
    error(...args) {
      // Always log errors, regardless of debug setting
      console.error(...args);
    },
    
    debug(...args) {
      if (debug.enabled && debug.level === 'debug') {
        console.debug(...args);
      }
    },
    
    // Add an info level
    info(...args) {
      if (debug.enabled && ['info', 'debug'].includes(debug.level)) {
        console.info(...args);
      }
    }
  };