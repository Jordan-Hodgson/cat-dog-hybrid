const isDev = process.env.NODE_ENV !== 'production';

export const logger = {
  info: (msg: string, meta?: Record<string, unknown>): void => {
    if (isDev) console.warn(`[info] ${msg}`, meta ?? '');
  },
  warn: (msg: string, meta?: Record<string, unknown>): void => {
    console.warn(`[warn] ${msg}`, meta ?? '');
  },
  error: (msg: string, meta?: Record<string, unknown>): void => {
    console.error(`[error] ${msg}`, meta ?? '');
  },
};
