export type AppState = {
  data?: any;
  item?: any;
  dataLength?: number;
  selectedItemId?: number | string | undefined;
  isLoading: boolean;
  isLoaded: boolean;
  hasError: string | null;
  hasSuccess?: string | null;
};
