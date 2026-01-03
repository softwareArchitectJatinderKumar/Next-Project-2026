type Callback = (data: any) => void;

const events: Record<string, Callback[]> = {};

const eventBus = {
  on(event: string, callback: Callback) {
    if (!events[event]) events[event] = [];
    events[event].push(callback);
  },

  off(event: string, callback: Callback) {
    if (!events[event]) return;
    events[event] = events[event].filter(cb => cb !== callback);
  },

  emit(event: string, data?: any) {
    if (!events[event]) return;
    events[event].forEach(cb => cb(data));
  },
};
export default eventBus;
