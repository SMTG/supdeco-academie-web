import React from "react";
import NavBar from "./NavBar";
export default function Layout({ children }) {
  return (
    <div>
      <NavBar />
      <main>{children}</main>
      <footer>
        <p>&copy; 2023 Supdeco. Tous droits réservés.</p>
      </footer>
    </div>
  );
}
