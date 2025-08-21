import { ShowArrow } from '@/components/icons';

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

export const UserInfo = ({userInfo}: props) => {
  return (
    <div className="MtHeader__infoUser">
      <button
        className="button button__link MtHeader__accountAsociated open-modal"
        data-activator="cuentas-asociadas-modal"
        type="button"
        id="accountAsociated"
      >
        <div className="MtHeader__user">
          <p className="MtHeader__userName">¡Hola, {userInfo.nombre}!</p>
          <span className="MtHeader__userLine"></span>
          <div className="MtHeader__userNumber">
            <div>
              <p>{userInfo.telefonoEspacios}</p>
            </div>

            {/* <ShowArrow /> */}
          </div>
        </div>
      </button>
    </div>
  );
};
