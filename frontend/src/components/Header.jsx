import "./Header.css";
import { NavLink } from "react-router";
import {
  ChevronLeft,
  ChevronRight,
  Moon,
  Sun,
  CircleUserRound,
  Bell
} from "lucide-react";
import { money, idToName } from "../utils/format";
import { accountIcons, getIcon } from "../assets/Icons";

export function Header({
  theme,
  toggleTheme,
  accounts,
  setCurAccountIndex,
  accTotals,
  curAccountIndex,
}) {
  const acc = accTotals[curAccountIndex];

  const nextAcc = () => {
    setCurAccountIndex((i) => (i === accounts.length - 1 ? 0 : i + 1));
  };
  const prevAcc = () => {
    setCurAccountIndex((i) => (i === 0 ? accounts.length - 1 : i - 1));
  };

  return (
    <nav>
      <section className="left-sec">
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
          <span className="acc-currency">{acc?.currency}</span>
          {money(
            acc?.balance -
              acc?.expense +
              acc?.income
          || 0)}
        </div>

        <button className="header-btn theme-switcher-btn" onClick={toggleTheme}>
          {theme === "dark" ? <Sun /> : <Moon />}
        </button>

        <button className="header-btn">
          <Bell />
        </button>

        <a className="user-icon">
          <CircleUserRound />
        </a>
      </section>
    </nav>
  );
}
