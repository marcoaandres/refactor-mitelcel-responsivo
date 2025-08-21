import Image from 'next/image';
import { HolaTelcel, PlayStore, AppStore, AppGallery, Twitter, Facebook, Youtube, Amex, Mastercard, Visa, WebAccess } from '@/components/icons';


type Redirects = {
  href?: string;
  icon?: React.ReactNode;
  label?: string;
  alt?: string;
}

const linkApps: Redirects[] = [
  {
    href: "https://play.google.com/store/apps/details?id=com.speedymovil.wire&amp;hl=es",
    label: "Descarga el App de Mi Telcel en la tienda de Play Store",
    icon: <PlayStore/>,
    alt: "Logo Play Store"
  },
  {
    href: "https://apps.apple.com/mx/app/mi-telcel/id492764073",
    label: "Descarga el App de Mi Telcel en la tienda de app store",
    icon: <AppStore/>,
    alt: "Logo App Store"
  },
  
  {
    href: "https://appgallery.huawei.com/#/app/C100954407?locale=en_US&amp;source=appshare&amp;subsource=C100954407",
    label: "Descarga el App de Mi Telcel en la tienda de app Gallery",
    icon: <AppGallery/>,
    alt: "Logo App Gallery"
  },
];

const socialLinks: Redirects[] = [
  {
    href: "https://twitter.com/telcel",
    label: "",
    icon: <Twitter/>,
    alt: "Logo Twitter"
  },
  {
    href: "https://web.facebook.com/Telcel",
    label: "",
    icon: <Facebook/>,
    alt: "Logo Facebook"
  },
  {
    href: "https://www.youtube.com/user/Telceloficial",
    label: "",
    icon: <Youtube/>,
    alt: "Logo YouTube"
  },
  {
    href: "http://holatelcel.com/",
    label: "",
    icon: <HolaTelcel/>,
    alt: "logo holaTelcel"
  },
];

const paymentsMethods: Redirects[] = [
  {
    icon: <Amex/>,
  },
  {
    icon: <Mastercard/>,
  },
  {
    icon: <Visa/>,
  },
];

const policies: Redirects[] = [
  {
    href: "https://www.telcel.com/mundo_telcel/quienes-somos/corporativo/carta-derechos-usuarios",
    label: "Carta de Derechos",
  },
  {
    href: "/mitelcel/informacion/terminos",
    label: "Términos y condiciones",
  },
  {
    href: "https://www.telcel.com/aviso-de-privacidad",
    label: "Aviso de Privacidad",
  },
  {
    href: "https://www.telcel.com/mundo_telcel/quienes-somos/corporativo/uso-cookies",
    label: "Política de Uso de Cookies",
  },
];

export const Footer = () => {
    const date = new Date();
    const currentDate = date.getFullYear();
  return (
    <footer>
      <div className="MtFooter">
        <div className="MtFooter__wrapperInfo">
          <div className="MtFooter__wrapperInfo__infoFooter">
            <div className="MtFooter__wrapperInfo__infoFooter__downloadApp">
              <p>Descarga la App</p>
              <div className="MtFooter__wrapperInfo__infoFooter__downloadApp__logos">
                {
                  linkApps.map((item) => (
                      <a
                      key={item.alt}
                      href={item.href}
                      aria-label={item.label}
                      target="_blank"
                      title="se abrirá en otra pestaña"
                    >
                      {item.icon}
                    </a>
                  ))
                }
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
                        {item.icon}
                      </div>{' '}
                    </a>
                  ))
                }
              </div>
            </div>
            <div className="MtFooter__wrapperInfo__infoFooter__paymentMethods">
              <p>Formas de pagos</p>
              <div className="MtFooter__wrapperInfo__infoFooter__paymentMethods__icons">
                {
                  paymentsMethods.map((item, i) => (
                    <div key={`paymentsMethods-${i}`}>
                      <div
                       className="iconSVG">
                        {item.icon}
                      </div>{' '}
                    </div>
                  ))
                }
                
              </div>
            </div>
            <div className="MtFooter__wrapperInfo__infoFooter__certificates">
              <p>Certificados</p>
              <div className="MtFooter__wrapperInfo__infoFooter__certificates__logos">
                <Image
                width={61}
                height={24}
                alt="Telcel Empresa Socialmente Responsable"
                  src={"/images/MtFooter/ESR.svg"}
                />
                <a href="/mitelcel/informacion/accesibilidad" target="_blank">
                  <WebAccess/>
                </a>
              </div>
            </div>
          </div>

          <div className="MtFooter__wrapperInfo__policiesContainer">
            {
              policies.map((item, i) => (
                <a
                  key={`policies-${i}`}
                  href={item.href}
                  target="_blank">
                  {item.label}
                </a>
              ))
            }

          </div>
        </div>
      </div>
      <div className="CopyRight">
        <p>
          &copy;{currentDate} Radiomóvil Dipsa S.A. de C.V. Todos los derechos reservados
        </p>
      </div>
    </footer>
  );
};
