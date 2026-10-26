import './Header.css'
import { ChevronLeft, ChevronRight, Moon, Sun, CircleUserRound } from 'lucide-react'

export function Header({ theme, toggleTheme }) {

  return (
    <nav>
      <section className="left-sec">
        <a className="chevron-left">
          <ChevronLeft />
        </a>
        <span className="page-title">Wallet-1</span>
        <a className="chevron-right">
          <ChevronRight />
        </a>
      </section>
    
      <section className="right-sec">
        <p>Cash</p>

        <select>
          <option value="today">$3,000.00</option>
        </select>

        <button className="theme-switcher-btn" onClick={toggleTheme}>
          {theme === "dark" ? <Sun /> : <Moon />}
        </button>

        <a className="user-icon">
          <CircleUserRound />
        </a>
      </section>
    </nav>
  );
}