"use client";

import { useState } from "react";
import Navigation from "./navigation";
import Menu from "./menu";

const Header = () => {
  const [isOpenMenu, setIsOpenMenu] = useState<boolean>(false);

  const handleOpenMenu = () => {
    setIsOpenMenu(!isOpenMenu);
  }

  return (
    <header className="fixed top-0 left-0 w-full z-999">
      <Navigation isOpenMenu={isOpenMenu} handleOpenMenu={handleOpenMenu} />
      <Menu isOpenMenu={isOpenMenu} handleOpenMenu={handleOpenMenu} />
    </header>
  );
};

export default Header;
