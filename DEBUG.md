# Debugging Steps

## 1. Install Dependencies
First, make sure all dependencies are installed:
```bash
npm install
```

## 2. Check Browser Console
Open your browser's developer console (F12) and check for any errors. Common issues:
- Missing module errors
- Import errors
- Runtime errors

## 3. Check Terminal Output
Look at the terminal where you ran `npm run dev` for any build errors.

## 4. Verify Dependencies
Run this to check if packages are installed:
```bash
npm list react react-dom react-router-dom
```

## 5. Clear Cache and Reinstall
If issues persist:
```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

## Common Issues:

### Blank Page
- Check browser console for JavaScript errors
- Verify all dependencies are installed
- Check if CSS is loading (inspect Network tab)

### Import Errors
- Make sure path aliases are working (`@/` should resolve to `src/`)
- Verify all UI component dependencies are installed

### CSS Not Loading
- Check if Tailwind is processing correctly
- Verify `@tailwind` directives are uncommented in `index.css`
