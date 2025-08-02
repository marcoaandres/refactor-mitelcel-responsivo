import Image from 'next/image';

type Redirects = {
  href: string;
  image: string;
  label?: string;
  alt?: string;
}

const linkApps: Redirects[] = [
  {
    href: "https://play.google.com/store/apps/details?id=com.speedymovil.wire&amp;hl=es",
    label: "Descarga el App de Mi Telcel en la tienda de Play Store",
    image: "/images/MtFooter/playStore.svg",
    alt: "Logo Play Store"
  },
  {
    href: "https://apps.apple.com/mx/app/mi-telcel/id492764073",
    label: "Descarga el App de Mi Telcel en la tienda de app store",
    image: "/images/MtFooter/appStore.svg",
    alt: "Logo App Store"
  },
  
  {
    href: "https://appgallery.huawei.com/#/app/C100954407?locale=en_US&amp;source=appshare&amp;subsource=C100954407",
    label: "Descarga el App de Mi Telcel en la tienda de app Gallery",
    image: "/images/MtFooter/appGallery.svg",
    alt: "Logo App Gallery"
  },
]
const socialLinks: Redirects[] = [
  {
    href: "https://twitter.com/telcel",
    label: "",
    image: "/images/MtFooter/twitter.svg",
    alt: "Logo Twitter"
  },
  {
    href: "https://web.facebook.com/Telcel",
    label: "",
    image: "/images/MtFooter/facebook.svg",
    alt: "Logo Facebook"
  },
  {
    href: "https://www.youtube.com/user/Telceloficial",
    label: "",
    image: "/images/MtFooter/youtube.svg",
    alt: "Logo YouTube"
  },
  {
    href: "http://holatelcel.com/",
    label: "",
    image: "/images/MtFooter/holaTelcel.svg",
    alt: "logo holaTelcel"
  },
]

export const Footer = () => {
  return (
    <footer>
      <div className="MtFooter">
        <div className="MtFooter__wrapperInfo">
          <div className="MtFooter__wrapperInfo__infoFooter">
            <div className="MtFooter__wrapperInfo__infoFooter__downloadApp">
              <p>Descarga la App</p>
              <div className="MtFooter__wrapperInfo__infoFooter__downloadApp__logos">
                {linkApps.map((item) => (
                    <a
                    key={item.alt}
                    href={item.href}
                    aria-label={item.label}
                    target="_blank"
                    title="se abrirá en otra pestaña"
                  >
                    <Image
                      width={24}
                      height={24}
                      src={item.image}
                      alt={item.alt || ""}
                    />
                  </a>
                ))}
                

              </div>
            </div>
            <div className="MtFooter__wrapperInfo__infoFooter__socialNetworks">
              <p>Síguenos en redes sociales</p>
              <div className="MtFooter__wrapperInfo__infoFooter__socialNetworks__icons">
                {
                  socialLinks.map((item, i)=>(
                    <a
                      key={`socialLinks-${i}`}
                      href={item.href}
                      aria-label=""
                      target="_blank"
                      title=""
                    >
                      <div className="iconSVG">
                        <Image
                        width={24}
                        height={24}
                        src={item.image}
                        alt={item.alt || ""}
                      />
                      </div>{' '}
                    </a>
                  ))
                }

                

                

              </div>
            </div>
            <div className="MtFooter__wrapperInfo__infoFooter__paymentMethods">
              <p>Formas de pagos</p>
              <div className="MtFooter__wrapperInfo__infoFooter__paymentMethods__icons">
                <div className="iconSVG">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g clipPath="url(#clip0_188_3865)">
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M12.037 9.245H10.518L11.278 7.414L12.037 9.245ZM13.037 11.62H14.756L12.285 6.02H10.318L7.84598 11.62H9.52598L9.98997 10.501H12.565L13.037 11.62ZM20.489 11.62H22V6.02H19.646L18.391 9.506L17.146 6.023H14.756V11.623H16.267V7.7L17.706 11.62H19.046L20.485 7.694L20.489 11.62ZM11.518 16.734V15.862H14.676V14.6H11.518V13.728H14.756V12.428H9.99097V18.028H14.756V16.728L11.518 16.734ZM20.463 15.217L22 16.852V13.6L20.463 15.217ZM19.994 18.029H22L19.346 15.215L22 12.432H20.025L18.386 14.223L16.763 12.432H14.756L17.395 15.232L14.756 18.032H16.707L18.354 16.225L19.994 18.029ZM22 22V18.831H19.587L18.346 17.457L17.096 18.831H9.14597V12.431H6.57298L9.75797 5.223H12.83L13.93 7.692V5.221H17.73L18.39 7.082L19.054 5.221H22.001V2H2.00098V22H22Z"
                        fill="currentColor"
                      ></path>
                    </g>
                    <defs>
                      <clipPath id="clip0_188_3865">
                        <rect width="24" height="24" fill="white"></rect>
                      </clipPath>
                    </defs>
                  </svg>
                </div>{' '}
                <div className="iconSVG">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g clipPath="url(#clip0_188_3861)">
                      <path
                        d="M14.4731 7.04614H9.51306V15.9601H14.4731V7.04614Z"
                        fill="currentColor"
                        fillOpacity="0.7"
                      ></path>
                      <path
                        d="M9.82803 11.504C9.82721 10.6455 10.0217 9.79809 10.3968 9.0259C10.7719 8.25372 11.3177 7.577 11.993 7.04696C11.1567 6.38963 10.1524 5.98084 9.09476 5.86734C8.03712 5.75383 6.96888 5.94015 6.01215 6.40505C5.05541 6.86996 4.24876 7.59467 3.68442 8.49633C3.12008 9.398 2.8208 10.4403 2.8208 11.504C2.8208 12.5677 3.12008 13.6099 3.68442 14.5116C4.24876 15.4133 5.05541 16.1379 6.01215 16.6028C6.96888 17.0677 8.03712 17.2541 9.09476 17.1406C10.1524 17.0271 11.1567 16.6183 11.993 15.961C11.3177 15.4309 10.7719 14.7542 10.3968 13.982C10.0217 13.2098 9.82721 12.3624 9.82803 11.504Z"
                        fill="currentColor"
                      ></path>
                      <path
                        d="M21.165 11.5031C21.165 12.5667 20.8657 13.6089 20.3014 14.5105C19.7371 15.4122 18.9305 16.1368 17.9738 16.6017C17.0171 17.0666 15.9489 17.253 14.8913 17.1395C13.8337 17.026 12.8293 16.6173 11.993 15.9601C12.6678 15.4295 13.2132 14.7527 13.5883 13.9806C13.9633 13.2085 14.1582 12.3614 14.1582 11.5031C14.1582 10.6447 13.9633 9.79758 13.5883 9.02552C13.2132 8.25346 12.6678 7.57663 11.993 7.04606C12.8293 6.38879 13.8337 5.98005 14.8913 5.86658C15.9489 5.75311 17.0171 5.93947 17.9738 6.40436C18.9305 6.86925 19.7371 7.59393 20.3014 8.49555C20.8657 9.39717 21.165 10.4394 21.165 11.5031Z"
                        fill="currentColor"
                      ></path>
                      <path
                        d="M20.6251 15.0161V14.8341H20.6991V14.7971H20.5121V14.8341H20.5861V15.0161H20.6251ZM20.9891 15.0161V14.7961H20.9321L20.8661 14.9471L20.8001 14.7961H20.7431V15.0161H20.7841V14.8501L20.8461 14.9931H20.8881L20.9501 14.8501V15.0161H20.9891Z"
                        fill="currentColor"
                      ></path>
                    </g>
                    <defs>
                      <clipPath id="clip0_188_3861">
                        <rect width="24" height="24" fill="white"></rect>
                      </clipPath>
                    </defs>
                  </svg>
                </div>{' '}
                <div className="iconSVG">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g clipPath="url(#clip0_188_3837)">
                      <path
                        d="M15.027 8.99989C13.607 8.99989 12.338 9.73589 12.338 11.0999C12.338 12.6599 14.589 12.7669 14.589 13.5509C14.589 13.8809 14.211 14.1759 13.565 14.1759C13.0058 14.1719 12.4563 14.03 11.965 13.7629L11.67 15.1319C12.2549 15.3627 12.8782 15.4811 13.507 15.4809C15.06 15.4809 16.281 14.7089 16.281 13.3259C16.281 11.6779 14.021 11.5739 14.021 10.8459C14.021 10.5879 14.331 10.3039 14.975 10.3039C15.4309 10.3101 15.8803 10.4123 16.294 10.6039L16.581 9.27789C16.0846 9.08994 15.5577 8.99568 15.027 8.99989ZM2.034 9.09989L2 9.29989C2.38759 9.3751 2.76774 9.48452 3.136 9.62689C3.829 9.87689 3.878 10.0269 3.995 10.4749L5.266 15.3749H6.966L9.6 9.09989H7.9L6.208 13.3679L5.52 9.74989C5.49653 9.56381 5.40365 9.39346 5.25995 9.27293C5.11625 9.15241 4.93232 9.0906 4.745 9.09989H2.034ZM10.28 9.09989L8.946 15.3769H10.568L11.9 9.09989H10.28ZM19.324 9.09989C19.1526 9.09788 18.9856 9.15347 18.8496 9.25773C18.7136 9.36199 18.6165 9.5089 18.574 9.67489L16.2 15.3769H17.9L18.229 14.4269H20.3L20.5 15.3769H22L20.691 9.09989H19.324ZM19.545 10.7999L20.045 13.1549H18.7L19.545 10.7999Z"
                        fill="currentColor"
                      ></path>
                    </g>
                    <defs>
                      <clipPath id="clip0_188_3837">
                        <rect width="24" height="24" fill="white"></rect>
                      </clipPath>
                    </defs>
                  </svg>
                </div>{' '}
              </div>
            </div>
            <div className="MtFooter__wrapperInfo__infoFooter__certificates">
              <p>Certificados</p>
              <div className="MtFooter__wrapperInfo__infoFooter__certificates__logos">
                <Image
                  width={100}
                  height={100}
                  src="../../images/MtFooter/ESR.svg"
                  alt="Telcel Empresa Socialmente Responsable"
                />
                <a href="/mitelcel/informacion/accesibilidad" target="_blank">
                  <Image
                    width={100}
                    height={100}
                    src="../../images/MtFooter/webAccess.svg"
                    alt="Sitio Web Accesible"
                  />
                </a>
              </div>
            </div>
          </div>
          <div className="MtFooter__wrapperInfo__policiesContainer">
            <a
              href="https://www.telcel.com/mundo_telcel/quienes-somos/corporativo/carta-derechos-usuarios"
              target="_blank"
            >
              Carta de Derechos
            </a>
            <a href="/mitelcel/informacion/terminos" target="_blank">
              Términos y condiciones
            </a>
            <a
              href="https://www.telcel.com/aviso-de-privacidad"
              target="_blank"
            >
              Aviso de Privacidad
            </a>
            <a
              href="https://www.telcel.com/mundo_telcel/quienes-somos/corporativo/uso-cookies"
              target="_blank"
            >
              Política de Uso de Cookies
            </a>
          </div>
        </div>
      </div>
      <div className="CopyRight">
        <p>
          ©2024 Radiomóvil Dipsa S.A. de C.V. Todos los derechos reservados
        </p>
      </div>
    </footer>
  );
};
