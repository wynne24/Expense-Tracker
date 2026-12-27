import './Sidebar.css'
import { PiggyBank, PanelLeft, House, ArrowLeftRight, ChartPie, Wallet, Goal, CircleUserRound, Settings } from 'lucide-react'
import { NavLink } from 'react-router'

export function Sidebar({ toggleSidebar, setToggleSidebar }) {
  return (
    <aside className={toggleSidebar ? "show" : "hide"}>
      <div className="sidebar-header">
        <NavLink to="/">
          <PiggyBank />
  
          <p>LILPIGGY</p>
        </NavLink>

        <button onClick={() => setToggleSidebar(cur => cur ? false : true)}>
          {toggleSidebar ? <PanelLeft /> : <PiggyBank className="logo"/>}
        </button>
      </div>

      <div className="sidebar-list">
        <ul className="sidebar-top">
          <li>
            <NavLink to="/" end>
              <House />
              <p>Overview</p>
            </NavLink>
          </li>
          <li>
            <NavLink to="/accounts">
              <Wallet />
              <p>Accounts / Wallets</p>
            </NavLink>
          </li>
          <li>
            <NavLink to="/transactions">
              <ArrowLeftRight />
              <p>Transactions</p>
            </NavLink>
          </li>
          <li>
            <NavLink to="goals">
              <Goal />
              <p>Goals / Budget Planning</p>
            </NavLink>
          </li>
          <li>
            <NavLink to="/dashboard">
              <ChartPie />
              <p>Dashboard</p>
            </NavLink>
          </li>
        </ul>

        <ul className="sidebar-btm">
          <li>
            <NavLink to="profile">
              <CircleUserRound />
              <p>Profile</p>
            </NavLink>
          </li>
          <li>
            <NavLink to="settings">
              <Settings />
              <p>Settings</p>
            </NavLink>
          </li>
        </ul>
      </div>
    </aside>
  );
}