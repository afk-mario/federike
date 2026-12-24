import { NavLink } from "react-router-dom";

import { ReactComponent as Logo } from "logo.svg";

import "./styles.css";

const { NODE_ENV } = process.env;

function Header() {
  return (
    <header className="header-site | wrapper">
      <nav className="border cluster">
        <NavLink className="title-wrapper | cluster" to="/">
          <span className="logo-wrapper">
            <Logo className="logo" aria-label="federike logo" />
          </span>
          <h1 className="title | hide-small">Federike</h1>
        </NavLink>
        <div className="routes-wrapper | cluster">
          {NODE_ENV === "development" ? (
            <>
              <NavLink
                className="icon"
                to="following"
                title="Following"
                aria-label="Following"
              >
                <span className="icon" aria-hidden="true">
                  ↪
                </span>
              </NavLink>
              <NavLink
                className="icon"
                to="followers"
                title="Followers"
                aria-label="Followers"
              >
                <span className="icon" aria-hidden="true">
                  ↩
                </span>
              </NavLink>
            </>
          ) : null}
          <NavLink className="icon" to="about" title="About" aria-label="About">
            <span className="icon" aria-hidden="true">
              Ⓘ
            </span>
          </NavLink>
          <NavLink className="icon" to="help" title="Help" aria-label="Help">
            <span className="icon" aria-hidden="true">
              
            </span>
          </NavLink>
          <NavLink
            className="icon"
            to="settings"
            title="Settings"
            aria-label="Settings"
          >
            <span className="icon" aria-hidden="true">
              ◯
            </span>
          </NavLink>
        </div>
      </nav>
    </header>
  );
}

export default Header;
