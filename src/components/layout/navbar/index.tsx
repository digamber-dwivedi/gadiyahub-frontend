import React from "react";

import SecondaryNav from "./SecondaryNav";
import NavbarMain from "./NavbarMain";

const Navbar = () => {
  return (
  
      <div className="drawer drawer-start lg:drawer-static">
        <header className="drawer-content flex flex-col">
          <NavbarMain />
          <SecondaryNav />
        </header>
      </div>
  
  );
};

export default Navbar;
