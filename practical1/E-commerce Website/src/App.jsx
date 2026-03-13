import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { HomePage, ProductCard } from './home.jsx';
import themes from './themes.js'

function App() {
  let [currentCount, setCurrentCount] = useState(0)
  let [currentTheme, setTheme] = useState(themes[0]);
  const buttons = [];

  /*{themes.map((theme) => {
          <button onClick={() => setTheme(theme)}
            style={{ backgroundColor: theme.colors.primary }}>{theme.name}</button>
})}*/
  for (let i = 0; i < themes.length; i++) {
    buttons.push(
      <button key={themes[i].id}
        onClick={() => setTheme(themes[i])}
        style={{ backgroundColor: themes[i].colors.primary }}
      >
        {themes[i].name}
      </button>
    );
  }
  return (
    <>
      Hello guys ???suno na suno na guys....

      <h1>{currentTheme.name}</h1>
      <h2 style={{ color: currentTheme.colors.primary }}>{currentTheme.colors.text}</h2>
      <h2 style={{ color: currentTheme.colors.accent }}>{currentTheme.colors.text}</h2>
      {buttons}
    </>
  );
}

export default App
