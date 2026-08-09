export type CoreState = {
  isLoading: boolean;
  isLoaded: boolean;
  hasError: string | null;
};

// This is the helper for Child Classes
// It forces TState to include CoreState + whatever data T holds
export type AppState<T, TExtra = object> = CoreState & {
  data: T[];
  item: T | null;
} & TExtra;
