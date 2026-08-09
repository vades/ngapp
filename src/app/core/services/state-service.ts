import { patchState, SignalState } from '@ngrx/signals';
import { CoreState } from '@shared/types';
import { environment, ApiPathKey } from '@env/environment';

/**
 * Abstract Base Service for state management using NgRx SignalState.
 * Provides standard operational flags (loading, loaded, error) and helper methods
 * to reduce boilerplate in child feature services.
 *
 * @template TState The type of the state, which must extend CoreState.
 */
export abstract class StateService<TState extends CoreState> {
  /**
   * The blueprint for the initial state.
   * Must be implemented by child services to define default values for resetting.
   */
  protected abstract readonly initialState: TState;

  /**
   * The reactive SignalState instance.
   * Child services must initialize this (usually via signalState(this.initialState)).
   */
  abstract readonly state: SignalState<TState>;

  /**
   * Each child must define which key it uses from environment.apiPath
   */
  protected abstract readonly apiPathKey: ApiPathKey;

  /**
   * Constructs a full URL.
   * @param id Optional ID for detail endpoints (e.g., /products/5)
   * @returns The full string URL
   */
  protected buildUrl(id?: string | number): string {
    const base = environment.apiEndpoint;
    const path = environment.apiPath[this.apiPathKey];

    // Ensure we don't have double slashes and handle IDs cleanly
    const url = `${base}${path}`;
    return id ? `${url}/${id}` : url;
  }

  /**
   * Sets the state to a 'loading' status.
   * Typically called immediately before an API request.
   * Resets hasError and isLoaded to ensure a clean state for the new request.
   */
  protected setIsLoading() {
    patchState(this.state, {
      isLoading: true,
      hasError: null,
      isLoaded: false,
    } as Partial<TState>);
  }

  /**
   * Sets the state to a 'loaded' status.
   * Typically called after a successful API response.
   * Stops the loading indicator and clears any previous errors.
   */
  protected setIsLoaded() {
    patchState(this.state, {
      isLoading: false,
      isLoaded: true,
      hasError: null,
    } as Partial<TState>);
  }

  /**
   * Sets the state to an 'error' status.
   * Typically called when an API request fails.
   *
   * @param message The error message to display in the UI.
   */
  protected setHasError(message: string) {
    patchState(this.state, {
      isLoading: false,
      hasError: message,
    } as Partial<TState>);
  }

  /**
   * Reverts the entire state back to the values defined in `initialState`.
   * Useful for clearing data when a user logs out or leaves a feature module.
   */
  public reset() {
    patchState(this.state, this.initialState);
  }

  /**
   * Resets operational flags (loading, loaded, error) while merging new partial data.
   * Useful for clearing specific data sets without resetting the entire state object.
   *
   * @param values The specific properties within the state to be updated/cleared.
   */
  protected resetTo(values: Partial<TState>) {
    patchState(
      this.state,
      (state) =>
        ({
          ...state,
          ...values,
          isLoading: false,
          isLoaded: false,
          hasError: null,
        }) as TState,
    );
  }
}
