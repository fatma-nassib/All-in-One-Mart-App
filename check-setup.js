// Quick diagnostic script to check setup
import { readFileSync } from 'fs'
import { existsSync } from 'fs'

console.log('🔍 Checking project setup...\n')

// Check package.json
if (existsSync('package.json')) {
  console.log('✅ package.json exists')
  const pkg = JSON.parse(readFileSync('package.json', 'utf-8'))
  console.log(`   Dependencies: ${Object.keys(pkg.dependencies || {}).length}`)
  console.log(`   DevDependencies: ${Object.keys(pkg.devDependencies || {}).length}`)
} else {
  console.log('❌ package.json not found')
}

// Check node_modules
if (existsSync('node_modules')) {
  console.log('✅ node_modules exists')
  const fs = require('fs')
  const dirs = fs.readdirSync('node_modules').filter(f => 
    fs.statSync(`node_modules/${f}`).isDirectory()
  )
  console.log(`   Installed packages: ${dirs.length}`)
  
  // Check critical packages
  const critical = ['react', 'react-dom', 'react-router-dom', 'vite']
  critical.forEach(pkg => {
    if (existsSync(`node_modules/${pkg}`)) {
      console.log(`   ✅ ${pkg} installed`)
    } else {
      console.log(`   ❌ ${pkg} MISSING`)
    }
  })
} else {
  console.log('❌ node_modules not found - run: npm install')
}

// Check key files
const keyFiles = [
  'src/main.tsx',
  'src/App.tsx',
  'src/index.css',
  'vite.config.ts',
  'tailwind.config.ts'
]

console.log('\n📁 Checking key files:')
keyFiles.forEach(file => {
  if (existsSync(file)) {
    console.log(`   ✅ ${file}`)
  } else {
    console.log(`   ❌ ${file} MISSING`)
  }
})

console.log('\n💡 Next steps:')
console.log('   1. If packages are missing: npm install')
console.log('   2. Start dev server: npm run dev')
console.log('   3. Check browser console (F12) for errors')
