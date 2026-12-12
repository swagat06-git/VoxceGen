type LogLevel = "info" | "warn" | "error";
class Logger {
  private logWithLevel(level: LogLevel, message: string, args?: unknown) {
    if (args !== undefined && args !== "") {
      // eslint-disable-next-line no-console
      console[level](`[${level.toUpperCase()}] ${message}`, args);
    } else {
      // eslint-disable-next-line no-console
      console[level](`[${level.toUpperCase()}] ${message}`);
    }
  }

  info(message: string, args?: unknown) {
    this.logWithLevel("info", message, args);
  }

  warn(message: string, args?: unknown) {
    this.logWithLevel("warn", message, args);
  }

  error(message: string, args?: unknown) {
    this.logWithLevel("error", message, args);
  }
}

export const logger = new Logger();
