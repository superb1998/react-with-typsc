import React, { Component } from 'react';

/**
 * Interface defining the state structure for the Counter component
 * This provides type safety for the component's internal state
 */
interface CounterState {
  // The count property must be a number
  // This prevents accidental assignment of strings or other types
  count: number;
}

/**
 * Interface for Counter component props (empty in this case)
 * Even if we don't have props now, it's good practice to define the interface
 * This makes it easy to add props later while maintaining type safety
 */
interface CounterProps {
  // Currently no props, but this interface can be extended
  // Example: initialCount?: number; (optional prop with default)
}

/**
 * Class Component converted to TypeScript
 * 
 * Key TypeScript Conversion Changes:
 * 1. Added CounterState interface to type the component state
 * 2. Added CounterProps interface for future extensibility
 * 3. Extended React.Component with generic types <CounterProps, CounterState>
 * 4. Added explicit type annotations for methods
 * 5. Used proper TypeScript syntax for state initialization
 * 6. File extension changed from .js to .tsx
 */
class Counter extends Component<CounterProps, CounterState> {
  /**
   * State initialization with proper TypeScript typing
   * The state object must conform to the CounterState interface
   */
  state: CounterState = {
    count: 0 // TypeScript ensures this is a number
  };

  /**
   * Increment method with explicit TypeScript typing
   * 
   * Key TypeScript features:
   * - Arrow function maintains 'this' context
   * - Explicit return type annotation (void)
   * - Type-safe state updates through setState
   */
  increment = (): void => {
    // TypeScript provides type safety for setState:
    // - Ensures we're updating valid state properties
    // - Prevents typos in property names
    // - Ensures correct data types
    this.setState({ 
      count: this.state.count + 1 
    });
    
    // TypeScript would catch these errors:
    // this.setState({ Count: 5 }); // Error: 'Count' doesn't exist (case sensitive)
    // this.setState({ count: "5" }); // Error: string not assignable to number
  };

  /**
   * Render method with explicit return type annotation
   * Returns React.ReactElement which represents React components/elements
   */
  render(): React.ReactElement {
    return (
      <div>
        {/* TypeScript ensures this.state.count is a number */}
        <p>Count: {this.state.count}</p>
        
        {/* TypeScript ensures onClick receives a function */}
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;

/**
 * Advanced TypeScript Features for Class Components:
 * 
 * 1. Constructor with props typing (if needed):
 * constructor(props: CounterProps) {
 *   super(props);
 *   this.state = { count: props.initialCount || 0 };
 * }
 * 
 * 2. Method parameter typing:
 * incrementBy = (amount: number): void => {
 *   this.setState({ count: this.state.count + amount });
 * };
 * 
 * 3. Event handler typing:
 * handleClick = (event: React.MouseEvent<HTMLButtonElement>): void => {
 *   // Handle click with full type safety
 * };
 * 
 * 4. Lifecycle methods with proper typing:
 * componentDidMount(): void {
 *   // Component mounted
 * }
 * 
 * componentDidUpdate(prevProps: CounterProps, prevState: CounterState): void {
 *   // Component updated with previous props and state typed
 * }
 */

/**
 * Usage Examples with TypeScript benefits:
 * 
 * ✅ Correct usage:
 * <Counter />
 * 
 * Benefits of TypeScript conversion:
 * - Compile-time error checking
 * - Better IDE support (autocomplete, refactoring)
 * - Self-documenting code through types
 * - Easier maintenance and debugging
 * - Prevention of runtime errors
 */
