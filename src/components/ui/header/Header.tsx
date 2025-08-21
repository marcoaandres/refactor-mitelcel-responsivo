'use client';

import { useState } from 'react';

import { Logo } from './Logo';
import { UserInfo } from './UserInfo';
import { Menu } from './Menu';

interface props{
  userInfo: {
    telefono: string,
    nombre: string,
    nombreLargo: string,
    telefonoEspacios: string,
    registrado: boolean,
    perfil: string,
    correo: string,
    region: string,
  }
}

export const Header = ({userInfo}: props) => {
    const [showMenu, setShowMenu] = useState<boolean>(false);

    const toggleMenu = () => {
      setShowMenu(!showMenu);
    }

  return (
    <header className={`MtHeader ${showMenu ? 'open_menu' : ''}`}>
      <div className="MtHeader__container">
        <Logo />
        <UserInfo  userInfo={userInfo} />
        <Menu toggleMenu={toggleMenu} />
      </div>
    </header>
  );
};
