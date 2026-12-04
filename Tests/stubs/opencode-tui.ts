// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
// Minimal stand-in for @opencode/plugin/tui; tests set the context that usePlugin returns.
let current: any;
export const Plugin = { define: (value: any) => value };
export const setContext = (context: any) => { current = context; };
export const usePlugin = () => current;
