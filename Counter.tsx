import React, { Component } from 'react';

/**
 * State interface for the Counter component
 *
 * This defines the shape of the component's internal state.
 * Using an interface ensures type safety when accessing and updating state.
 */
interface CounterState {
  /**
   * The current count value
   * @type {number} - Must be a number value
   */
  count: number;
}

/**
 * Counter Component
 *
 * A class-based React component that maintains a count state and allows
 * incrementing it through a button click.
 *
 * This demonstrates:
 * - Class component syntax in TypeScript
 * - State management with proper typing
 * - Event handling with type-safe methods
 *
 * @extends {Component<{}, CounterState>}
 * - First generic parameter {} indicates no props are expected
 * - Second generic parameter CounterState defines the state shape
 *
 * @example
 * ```tsx
 * <Counter />
 * // Renders a counter starting at 0 with an increment button
 * ```
 */
class Counter extends Component<{}, CounterState> {
  /**
   * Initialize the component state
   *
   * In TypeScript, we explicitly type the state using the CounterState interface.
   * This ensures that only valid state properties can be accessed or modified.
   */
  state: CounterState = {
    count: 0, // Initial count value
  };

  /**
   * Increment method
   *
   * Increases the count by 1 when called.
   * Using arrow function syntax ensures 'this' is properly bound to the component instance.
   *
   * @returns {void}
   */
  increment = (): void => {
    /**
     * Update state using setState
     * - Access current count from this.state
     * - Create new state object with incremented value
     * - setState triggers a re-render with the new value
     */
    this.setState({ count: this.state.count + 1 });
  };

  /**
   * Render method
   *
   * Defines what the component should display in the UI.
   *
   * @returns {JSX.Element} The component's JSX structure
   */
  render(): JSX.Element {
    /**
     * Return the component's JSX
     * - Display current count value from state
     * - Button with onClick handler to increment count
     * - onClick uses the arrow function to maintain proper 'this' context
     */
    return (
      <div>
        {/* Display the current count value */}
        <p>Count: {this.state.count}</p>

        {/* Button to increment the counter */}
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

/**
 * Export the component as default
 * This allows importing the component using: import Counter from './Counter'
 */
export default Counter;
