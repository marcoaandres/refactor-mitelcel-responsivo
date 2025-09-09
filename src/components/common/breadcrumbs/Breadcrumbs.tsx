import Link from "next/link";

import { HomeIcon } from "@/components";


export const Breadcrumbs = () => (
  <div className="MtBreadcrumbs">
    <nav className="MtBreadcrumbs__nav" role="navigation" aria-label="Ruta de navegación">
      <ol className="MtBreadcrumbs__list">
        <li>
          <Link href="/" className="MtBreadcrumbs__home-link" aria-label="Ir al Inicio">
              <div className="iconSVG">
                <HomeIcon width={24} height={24} />
              </div>
          </Link>
        </li>
        <li className="MtBreadcrumbs__item">
          <span className="MtBreadcrumbs__text">Mi cuenta</span>
        </li>
      </ol>
    </nav>
  </div>
);
