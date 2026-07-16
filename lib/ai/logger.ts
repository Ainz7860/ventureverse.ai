/**
 * Simple development logger for the AI service layer.
 */
export const aiLogger = {
  info: (message: string, meta?: any) => {
    if (process.env.NODE_ENV !== "production") {
      console.log(`[AI INFO]: ${message}`, meta ? meta : "");
    }
  },
  warn: (message: string, meta?: any) => {
    if (process.env.NODE_ENV !== "production") {
      console.warn(`[AI WARN]: ${message}`, meta ? meta : "");
    }
  },
  error: (message: string, error?: any) => {
    console.error(`[AI ERROR]: ${message}`, error ? error : "");
  },
  debug: (message: string, meta?: any) => {
    if (process.env.NODE_ENV === "development") {
      console.debug(`[AI DEBUG]: ${message}`, meta ? meta : "");
    }
  }
};
