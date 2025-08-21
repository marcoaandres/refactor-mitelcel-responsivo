import Image from 'next/image';
import Link from 'next/link';
export const Logo = () => {
  return (
    <div className="MtHeader__logo">
      <Link className="desktop" href="/mitelcel" aria-label="Mi Telcel">
        <Image
          width={100}
          height={100}
          src="/images/header/Logo_mi_telcel.svg"
          className="tablet"
          alt=""
          loading="lazy"
        />
        <Image
          width={100}
          height={100}
          src="/images/header/Logo_mi_telcel_mobile.svg"
          className="tablet"
          alt=""
          loading="lazy"
        />
      </Link>
      <button
        type="button"
        className="mobile button button__link openModalBot"
        aria-label="Abrir TelcelBot"
      >
        <Image
          width={100}
          height={100}
          src="/images/header/Logo-Telcel_BotAvatar.svg"
          alt=""
          loading="lazy"
        />
      </button>
    </div>
  );
};
