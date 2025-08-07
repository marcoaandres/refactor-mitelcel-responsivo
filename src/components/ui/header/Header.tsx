'use client';

import { useState } from 'react';

import { Logo } from './Logo';
import { UserInfo } from './UserInfo';
import { Menu } from './Menu';


export const Header = () => {
    const [showMenu, setShowMenu] = useState<boolean>(false);

    const toggleMenu = () => {
      setShowMenu(!showMenu);
    }

  return (
    <header className={`MtHeader ${showMenu ? 'open_menu' : ''}`}>
      <div className="MtHeader__container">
        <Logo />
        <UserInfo  />
        <Menu toggleMenu={toggleMenu} />
      </div>
    </header>
  );
};
