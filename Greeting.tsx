import React from 'react';

/**
 * Props interface for the Greeting component
 *
 * This defines the shape of the properties that the Greeting component expects.
 * Using an interface provides type safety and auto-completion in IDEs.
 */
interface GreetingProps {
  /**
   * The name of the person to greet
   * @type {string} - Must be a string value
   */
  name: string;
}

/**
 * Greeting Component
 *
 * A functional React component that displays a personalized greeting message.
 * This is a pure presentational component with no internal state.
 *
 * @param {GreetingProps} props - The component props containing the name
 * @returns {JSX.Element} A div element with the greeting message
 *
 * @example
 * ```tsx
 * <Greeting name="John" />
 * // Renders: <div>Hello, John!</div>
 * ```
 */
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  /**
   * Render the greeting message
   * - Destructures 'name' from props for cleaner syntax
   * - Uses JSX interpolation {} to insert the name value
   */
  return <div>Hello, {name}!</div>;
};

/**
 * Export the component as default
 * This allows importing the component using: import Greeting from './Greeting'
 */
export default Greeting;
