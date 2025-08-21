import { ExitArrow } from "@/components/icons";

interface props{
  toggleMenu: () => void;
}
export const Menu = ( {toggleMenu}: props ) => {
  const date = new Date();
  const currentDate = date.getFullYear();

  return (
    <>
      <div className="MtHeader__navigation">
        <nav>
          <section className="AccessCardContainer">
            <div className="AccessCardContainer__cards"></div>
          </section>
        </nav>

        <div className="MtHeader__navigationBottom">
          <button
            className="button button__primary"
            type="button"
            value="Cerrar sesión"
          >
            Cerrar sesión
            <div className="iconSVG">
              <ExitArrow/>
            </div>{' '}
          </button>
          <p>
           &copy;{currentDate} Radiomóvil Dipsa S.A. de C.V. Todos los derechos reservados
          </p>
        </div>
      </div>
      <button
        onClick={ () => toggleMenu() }
        className="button button__link MtHeader__buttonMenu"
        type="button"
        value="btnMenu.text"
        aria-label="Menú"
      >
        <div className="icon__menu">
          <span></span>
        </div>
      </button>
    </>
  );
};
