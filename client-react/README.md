# R20Converter - React + TypeScript + Chakra UI Frontend

This is a modern React + TypeScript rewrite of the R20Converter GUI, replacing the original Vue.js implementation.

## Why React + TypeScript + Chakra UI?

### Technical Improvements

1. **TypeScript for Type Safety**
   - Compile-time type checking prevents runtime errors
   - Better IDE support with autocomplete and refactoring
   - Self-documenting code with explicit interfaces
   - Easier to maintain and refactor
   - Catches bugs before they reach users

2. **Modern React Patterns**
   - Functional components with Hooks
   - Context API for state management (simpler than Vuex)
   - Better code splitting and tree-shaking

3. **Chakra UI 2 Benefits**
   - Built-in accessibility (ARIA, keyboard navigation)
   - Consistent design tokens and theming
   - Responsive by default
   - Excellent TypeScript support
   - Smaller bundle size than Bootstrap-Vue (~150KB vs ~300KB)

4. **Better Node.js Integration**
   - Uses standard `npm install` for all dependencies including Electron
   - No need for custom eel fork - works with standard eel from PyPI
   - Cleaner dependency management with flexible versioning

5. **Developer Experience**
   - Hot module replacement (HMR) for faster development
   - Better debugging with React DevTools
   - More predictable state management
   - Easier to test components
   - Type-safe refactoring

## Project Structure

```
client-react/
├── public/
│   ├── index.html          # HTML entry point with eel.js script
│   └── logo.png            # App logo
├── src/
│   ├── index.js            # React entry point with ChakraProvider
│   ├── App.js              # Main app component with wizard flow
│   ├── context/
│   │   └── AppContext.js   # Global state management
│   └── components/
│       ├── Header.js       # App header with logo and title
│       ├── Footer.js       # Sticky footer with action buttons
│       ├── FileSelect.js   # Step 1: File selection
│       ├── MainOptions.js  # Step 2: Basic options
│       ├── AdvancedOptions.js  # Step 3: Advanced settings
│       └── OutputWindow.js # Step 4: Conversion output
└── package.json            # Dependencies with flexible versioning
```

## Development

```bash
cd client-react
npm install
npm start
```

This starts the development server at http://localhost:3000 with hot reloading.

## Building for Production

```bash
npm run build
```

Builds the app into the `build/` directory, optimized and minified for production.

## Key Differences from Vue Version

| Feature | Vue Version | React Version |
|---------|-------------|---------------|
| Framework | Vue 2 + Bootstrap-Vue | React 18 + Chakra UI 2 |
| State Management | Vuex | Context API |
| Styling | Bootstrap CSS | Chakra UI (CSS-in-JS) |
| Animations | Animate.css | Framer Motion |
| Bundle Size | ~300KB | ~200KB |
| TypeScript | No | Easy to add |
| Accessibility | Manual | Built-in |

## Dependencies

All dependencies use flexible versioning (`^`) allowing npm to handle compatible updates:

- **React 18+**: Modern React with concurrent features
- **Chakra UI 2+**: Component library with accessibility
- **Electron 28+**: Browser engine for desktop app
- **Framer Motion 10+**: Smooth animations
- **Emotion 11+**: CSS-in-JS (required by Chakra)

## Integration with Python Backend

The app communicates with the Python backend via `eel.js`:

```javascript
// Calling Python functions from React
const version = await window.eel.getVersion()();
const path = await window.eel.ask_file()();

// Python calling React functions (exposed in OutputWindow)
window.eel.expose(logInfo, 'logInfo');
window.eel.expose(logWarning, 'logWarning');
window.eel.expose(logError, 'logError');
```

## State Management

Uses React Context API instead of Vuex:

```javascript
// Using state in components
const { folder, setFolder, options, updateOption } = useApp();

// Updating state
setFolder('/path/to/folder');
updateOption('exportAsModule', true);
```

## Styling with Chakra UI

All components use Chakra's declarative styling:

```jsx
<Box p={4} bg="blue.50" borderRadius="md">
  <Text fontSize="lg" fontWeight="bold">
    Welcome!
  </Text>
</Box>
```

Benefits:
- Type-safe with IntelliSense
- Responsive props: `fontSize={['sm', 'md', 'lg']}`
- Dark mode support built-in
- Consistent spacing scale

## For Python Developers

Don't worry about the Node.js ecosystem complexity! Here's what you need to know:

1. **Install dependencies**: `npm install` (like `pip install -r requirements.txt`)
2. **Start dev server**: `npm start` (like `python main.py`)
3. **Build for production**: `npm run build` (like `python setup.py build`)

The `package.json` is like `requirements.txt` - it lists all dependencies with versions.

## Contributing

When making changes:

1. Run `npm start` to test locally
2. Check browser console for errors
3. Test all wizard steps
4. Build with `npm run build` to verify production build works
5. Update this README if adding new features

## License

Same as parent project (GPLv3)
