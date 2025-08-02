import { ShowArrow } from '@/components/icons';

export const UserInfo = () => {
  return (
    <div className="MtHeader__infoUser">
      <button
        className="button button__link MtHeader__accountAsociated open-modal"
        data-activator="cuentas-asociadas-modal"
        type="button"
        id="accountAsociated"
      >
        <div className="MtHeader__user">
          <p className="MtHeader__userName">¡Hola, Karen!</p>
          <span className="MtHeader__userLine"></span>
          <div className="MtHeader__userNumber">
            <div>
              <p>55 1234 5678</p>
            </div>

            <ShowArrow />
          </div>
        </div>
      </button>
    </div>
  );
};
