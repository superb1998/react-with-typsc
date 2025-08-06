import React from 'react';
import Greeting from './Greeting';
import Counter from './Counter';

/**
 * Main App component demonstrating the usage of converted TypeScript components
 * 
 * This file shows how to:
 * 1. Import TypeScript React components
 * 2. Use them with proper type checking
 * 3. Benefit from TypeScript's compile-time error detection
 */

const App: React.FC = (): React.ReactElement => {
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>TypeScript React Components Demo</h1>
      
      {/* 
        Greeting Component Usage:
        - TypeScript ensures 'name' prop is provided and is a string
        - IDE will show autocomplete and catch type errors
      */}
      <div style={{ marginBottom: '20px', padding: '10px', border: '1px solid #ccc' }}>
        <h2>Functional Component (Greeting)</h2>
        <Greeting name="John Doe" />
        <Greeting name="Jane Smith" />
        
        {/* 
          TypeScript will catch these errors at compile time:
          <Greeting name={123} />        // Error: number not assignable to string
          <Greeting />                   // Error: missing required prop 'name'
        */}
      </div>

      {/* 
        Counter Component Usage:
        - No props required for this component
        - TypeScript ensures proper component instantiation
      */}
      <div style={{ padding: '10px', border: '1px solid #ccc' }}>
        <h2>Class Component (Counter)</h2>
        <Counter />
      </div>
    </div>
  );
};

export default App;

/**
 * Benefits of TypeScript Conversion Summary:
 * 
 * 1. **Type Safety**: Compile-time error checking prevents runtime errors
 * 2. **Better IDE Support**: Autocomplete, refactoring, and error highlighting
 * 3. **Self-Documenting Code**: Types serve as documentation
 * 4. **Easier Maintenance**: Refactoring is safer with type checking
 * 5. **Team Development**: Consistent interfaces across team members
 * 6. **Debugging**: Easier to identify and fix issues during development
 */
