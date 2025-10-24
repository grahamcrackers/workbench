const isDev = import.meta.env.MODE === "development";

export const logger = isDev
    ? {
          // Development: preserve line numbers, skip timestamps
          info: console.info.bind(console, "%c[INFO]", "color: #3b82f6; font-weight: bold"),
          error: console.error.bind(console, "%c[ERROR]", "color: #ef4444; font-weight: bold"),
      }
    : {
          // Production: add timestamps, lose line numbers
          info(...args: unknown[]) {
              console.info(`[${new Date().toISOString()}] [INFO]`, ...args);
          },
          error(...args: unknown[]) {
              console.error(`[${new Date().toISOString()}] [ERROR]`, ...args);
          },
      };
