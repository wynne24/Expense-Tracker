import "./Header.css";
import { NavLink } from "react-router";
import {
  ChevronLeft,
  ChevronRight,
  Moon,
  Sun,
  CircleUserRound,
  Bell,
  Menu,
  PiggyBank
} from "lucide-react";
import { money, idToName } from "../utils/format";
import { accountIcons, getIcon } from "../assets/Icons";
import avatars from '../data/avatars.js';

export function Header({
  theme,
  toggleTheme,
  accounts,
  setCurAccountIndex,
  accTotals,
  curAccountIndex,
  profile,
  setToggleSidebar
}) {
  const acc = accTotals[curAccountIndex];

  const accBalance = acc?.balance - acc?.expense + acc?.income;

  const selectedAvatar = avatars.find((avatar) => avatar.id === profile.avatar) ?? avatars[0];

  const nextAcc = () => {
    setCurAccountIndex((i) => (i === accounts.length - 1 ? 0 : i + 1));
  };
  const prevAcc = () => {
    setCurAccountIndex((i) => (i === 0 ? accounts.length - 1 : i - 1));
  };

  return (
    <div className="navbar-header">
      <nav>
        <section className="left-sec">
          <button 
            className="menu-btn"
            onClick={() => setToggleSidebar(cur => cur ? false : true)}>
            <Menu />
          </button>

          <button className="chevron-left" onClick={prevAcc}>
            <ChevronLeft />
          </button>
          <NavLink to="/accounts" className="acc-title">
            {acc && <p>{acc?.name}</p>}
            {getIcon(acc?.icon, accountIcons)}
          </NavLink>

          <button className="chevron-right" onClick={nextAcc}>
            <ChevronRight />
          </button>
        </section>

        <section className="right-sec">
          <p className="acc-type">{idToName(acc?.type)}</p>

          <div className="acc-balance">
            <span className="acc-currency">
              {accBalance < 0 && "-"}
              {acc?.currency}
            </span>
            {money(Math.abs(accBalance || 0))}
          </div>

          <button className="header-btn theme-switcher-btn" onClick={toggleTheme}>
            {theme === "dark" ? <Sun /> : <Moon />}
          </button>

          {/* <button className="header-btn">
            <Bell />
          </button> */}

          <NavLink to="/profile" className="user-icon">
            <img src={selectedAvatar.src} />
          </NavLink>
        </section>
      </nav>
    </div>
  );
}
