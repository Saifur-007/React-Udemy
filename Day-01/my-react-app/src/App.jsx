import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function Playground() {
  const [name, setName] = useState('')

  return (
    <section id="playground" aria-labelledby="playground-title">
      <div>
        <h2 id="playground-title">React playground</h2>
        <p>Change the name to update the greeting as you type.</p>
        <label htmlFor="greeting-name">Your name</label>
        <input
          id="greeting-name"
          type="text"
          placeholder="e.g. Alex"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
      </div>
      <div className="greeting-preview">
        <span>Live preview</span>
        <output htmlFor="greeting-name">Hello, {name.trim() || 'world'}!</output>
      </div>
    </section>
  )
}

function ReactBasics() {
  return (
    <section id="basics" aria-labelledby="basics-title">
      <h2 id="basics-title">React basics</h2>
      <p>Explore how the demos on this page work.</p>
      <details>
        <summary>How does the counter remember each click?</summary>
        <p>
          The counter stores its number in React state. Each click adds one to
          the previous value, and React updates the button to show the new count.
        </p>
      </details>
      <details>
        <summary>Why does the greeting change as I type?</summary>
        <p>
          Each edit updates the name stored in state. The greeting displays that
          name, or “world” when the input is empty or contains only spaces.
        </p>
      </details>
    </section>
  )
}

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <nav className="navbar" aria-label="Main navigation">
        <a className="home-link" href="#root">
          <img src={reactLogo} width="24" height="24" alt="" />
          Home
        </a>
        <a href="#docs">Documentation</a>
        <a href="#social">Community</a>
        <a href="#playground">Playground</a>
        <a href="#basics">React basics</a>
      </nav>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Hello, React!</h1>
          <p>
            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <Playground />

      <div className="ticks"></div>
      <ReactBasics />
    </>
  )
}

export default App
