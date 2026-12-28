import React from "react";
import { NavLink } from "react-router-dom";
import styles from "./NavBar.module.css";

function NavBar() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.navContainer}>
        <NavLink to="/" className={styles.logo}>
          Foodie
        </NavLink>

        <div className={styles.navLinks}>
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? styles.activeLink : styles.navLink
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/search"
            className={({ isActive }) =>
              isActive ? styles.activeLink : styles.navLink
            }
          >
            Restaurants
          </NavLink>

          <NavLink
            to="/my-bookings"
            className={({ isActive }) =>
              isActive ? styles.activeLink : styles.navLink
            }
          >
            My Bookings
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;