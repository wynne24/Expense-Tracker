import './Navbar.css';
import { House, ArrowLeftRight, ChartPie, Wallet, Goal, CircleUserRound, Settings } from 'lucide-react'
import { NavLink } from 'react-router'

export function Navbar() {
  return (
    <ul className="navbar-list">
      <li>
        <NavLink to="/">
          <House />
        </NavLink>
      </li>

      <li>
        <NavLink to="/accounts">
          <Wallet />
        </NavLink>
      </li>

      <li className='nav-trans'>
        <NavLink to="/transactions">
          <ArrowLeftRight />
        </NavLink>
      </li>

      <li>
        <NavLink to="goals">
          <Goal />
        </NavLink>
      </li>
      <li>
        <NavLink to="/dashboard">
          <ChartPie />
        </NavLink>
      </li>

      {/* <li>
        <NavLink to="profile">
          <CircleUserRound />
        </NavLink>
      </li>
      <li>
        <NavLink to="settings">
          <Settings />
        </NavLink>
      </li> */}
    </ul>
  );
}