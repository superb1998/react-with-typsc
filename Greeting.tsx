import React from 'react';

/**
 * Interface defining the props structure for the Greeting component
 * This ensures type safety by explicitly defining what props this component expects
 */
interface GreetingProps {
  // The 'name' prop is required and must be a string
  // Using string type ensures we can only pass text values
  name: string;
}

/**
 * Functional Component converted to TypeScript
 * 
 * Key TypeScript Conversion Changes:
 * 1. Added GreetingProps interface to define prop types
 * 2. Explicitly typed the props parameter using React.FC<GreetingProps>
 * 3. Added React.ReactElement return type annotation for clarity
 * 4. File extension changed from .js to .tsx
 */

// Method 1: Using React.FC (Functional Component) with generic type
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  // The component now has full type safety:
  // - 'name' is guaranteed to be a string
  // - TypeScript will catch any attempts to pass wrong types
  // - IDE will provide autocomplete and error checking
  
  return <div>Hello, {name}!</div>;
};

// Alternative Method 2: Direct function typing (more explicit)
// const Greeting = ({ name }: GreetingProps): React.ReactElement => {
//   return <div>Hello, {name}!</div>;
// };

export default Greeting;

/**
 * Usage Examples with TypeScript benefits:
 * 
 * ✅ Correct usage:
 * <Greeting name="John" />
 * 
 * ❌ TypeScript will catch these errors:
 * <Greeting name={123} />        // Error: number not assignable to string
 * <Greeting />                   // Error: missing required prop 'name'
 * <Greeting name="John" age={25} /> // Error: 'age' prop doesn't exist
 */
