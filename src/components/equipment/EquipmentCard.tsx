import Image from 'next/image';
import { Equipment} from '@/interfaces';

interface Props {
    equipment: Equipment;
}
export const EquipmentCard = ({equipment}: Props) => {
  return (
    <div className="card card-products">
      <div className="card-products--top">
        <div className="card-products--top_left">
          <span
            className="card-products--label"
            style={{
              backgroundColor: 'rgb(233, 236, 247)',
              color: 'rgb(28, 66, 180)',
            }}
          >
            Preventa
          </span>

          <div className="card-products--img_container">
            <Image
              alt="Imagen de producto"
              width={108}
              height={108}
              src={equipment.imagen}
            />
          </div>
          <ul className="card-products--container_colors">
            <li className="card-products--color">
              <span className="card-products--color_accessible">ROJO</span>
              <span
                className="card-products--color_hex"
                style={{ backgroundColor: '#FF4500' }}
              ></span>
            </li>
          </ul>
        </div>

        <div className="card-products--top_right">
          <div className="card-products--data">
            <p className="card-products--data_model">{equipment.marca} | {equipment.modelo}</p>
            <p className="card-products--data_name">{equipment.nombreComercial}</p>
            <p className="card-products--data_capacity">{equipment.capacidadValue}{equipment.capacidadUnit}</p>
          </div>

          <div className="card-products--acquire">
            <p>Llévatelo con tu plan Telcel</p>
            <p className="card-products--acquire_price">Renuévalo!</p>
            <div className="card-products--acquire_bonus"></div>

            <div className="card-products--acquire_bonus">
              <span className="card-products--acquire_bonus-gift">
                <Image
                  src="/images/carrusel-equipos/icon-promos.svg"
                  alt=""
                  width={16}
                  height={16}
                />
                +1 regalo
              </span>

              <span className="card-products--acquire_bonus-shipment">
                <Image
                  src="/images/carrusel-equipos/icon-delivery.svg"
                  alt=""
                  width={16}
                  height={16}
                />
                Gratis
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="card-products--bottom">
        <a
          className="btn btn--primary"
          href={equipment.url}
          target="_blank"
          aria-label={`${equipment.marca} ${equipment.modelo}`}
          data-url={equipment.url}
          data-marca={`${equipment.marca}`}
          data-modelo={`${equipment.modelo}`}
          data-nombre={`${equipment.nombreComercial}`}
        >
          Lo quiero
        </a>
      </div>
    </div>
  );
};
