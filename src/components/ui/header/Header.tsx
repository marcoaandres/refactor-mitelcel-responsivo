import { Logo } from './Logo';
// import { Seeker } from './Seeker';
import { UserInfo } from './UserInfo';
import { Menu } from './Menu';

export const Header = () => {
  return (
    <header className="MtHeader">
      <div className="MtHeader__container">
        <Logo />
        <UserInfo />
        {/* <Seeker/> */}
        <Menu />
      </div>
    </header>
  );
};
