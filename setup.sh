#!/bin/bash

# TypeScript React Setup Script
# This script sets up a proper TypeScript React environment

echo "Setting up TypeScript React environment..."

# Install dependencies
echo "Installing React and TypeScript dependencies..."
npm install react react-dom typescript @types/react @types/react-dom

# Install development dependencies
echo "Installing development dependencies..."
npm install -D @types/node

echo "Setup complete!"
echo ""
echo "Next steps:"
echo "1. Run 'npm start' to start the development server"
echo "2. Open the TypeScript files (.tsx) to see the converted components"
echo "3. Check the README.md for detailed explanation of changes"
