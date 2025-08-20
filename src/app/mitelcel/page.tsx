import { Card, ConsumptionCard, ConsumtionCarousel, CtaLink, CtaModal, EquipmentCarousel } from "@/components";
import { Balance, Consumption, Schema, Equipments } from "@/interfaces";


export default async function NamePage() {

  const API_URL = process.env.API_URL;

  const chargeSchema: Schema = await fetch(`${API_URL}/schema`)
  .then(resp => resp.json());

  const balance: Balance = await fetch(`${API_URL}/prepago/saldo`)
  .then(resp => resp.json());

  const consumption: Consumption = await fetch(`${API_URL}/pospago/consumos`)
  .then(resp => resp.json());

  const {consumos} = consumption;

  const equipments: Equipments = await fetch(`${API_URL}/carruselEquipos/equipo`)
  .then(resp => resp.json());

  const {equipos} = equipments;

  const currentConsumption = consumos.filter((consumo) => consumo.tipoPaquete === "INCLUIDOPOST" || consumo.tipoPaquete =="PROMOCLAROPAY");

  const setCurrentConsumption = currentConsumption.map( consumption => ({
    ...consumption,
    nombreOferta: "Datos Promocionales"
  }));

  const additionalPackages = consumos.filter((consumo) => consumo.tipoPaquete === 'SINLIMITE' || consumo.tipoPaquete === 'PORTIEMPO' || consumo.tipoPaquete === 'AMIGO' || consumo.tipoPaquete === "MASMEGASADICIONAL" || consumo.tipoPaquete === "MASDATOSAPPS" || consumo.tipoPaquete === "NOCHESSINLIMITE" || consumo.tipoPaquete === "ENTUCASA" || consumo.tipoPaquete === "CLAROMUSICAILIMITADO" || consumo.tipoPaquete.includes("ROAMING") || consumo.tipoPaquete == "AMIGOCONTIGO");

  const setAdditionalPackages = additionalPackages.map( product => ({
    ...product,
    nombreOferta: (product.tipoPaquete === "MASDATOSAPPS") ? "Más Datos Apps" : "Datos Promocionales"
  }))
  return (
    <>
      <section>
        <Card>
          <div className="PaymentInfo__head">
            <span className="PaymentInfo__type">Mi plan:</span>
            <p className="PaymentInfo__head_title">{chargeSchema.esquemaActual}</p>
            <CtaModal title="Mostrar detalles" />
          </div>

          <div className="PaymentInfo__bill">
            <ul>
              <li className="PaymentInfo__item_titleAmount">
                <span className="PaymentInfo__title">Saldo Amigo:</span>
                <span className="PaymentInfo__item_value PaymentInfo__item_valueAmount">
                  ${balance.saldoDTO.saldoAmigo}
                </span>
              </li>
              <li className="">
                <span className="PaymentInfo__title">Vencimiento:</span>
                <span className="PaymentInfo__item_value">{balance.saldoDTO.vigencia}</span>
              </li>
            </ul>
            <CtaLink href="#" title="Pagar" />
          </div>

          {/* <div className="PaymentInfo__bill">
            <ul>
              <li className="PaymentInfo__item_titleAmount">
                <span className="PaymentInfo__title">Saldo mix:</span>
                <span className="PaymentInfo__item_value PaymentInfo__item_valueAmount">
                  $5.00
                </span>
              </li>
              <li className="">
                <span className="PaymentInfo__title">Vencimiento:</span>
                <span className="PaymentInfo__item_value">
                  20 de noviembre del 2025
                </span>
              </li>
            </ul>
            <CtaModal title="Mostrar otros saldos" />
          </div> */}
        </Card>
      </section>

      <section className="ConsumptionSection">   
        {
          setCurrentConsumption.length == 1 &&
          <section className="ContainerConsumptions">
            <p className="section-title ">Mis paquetes adicionales</p>
            {
              setCurrentConsumption.map((consumo, i) =>(
                <ConsumptionCard consumo={consumo} key={`consumtion-card-1-${i}`} />
              ))
            }
        </section>
        }   
        {
          setCurrentConsumption.length > 1 &&
          <section className="ContainerConsumptions SwiperConsumptionGraphic">
            <p className="section-title ">Mis paquetes adicionales</p>
            {
              <ConsumtionCarousel consumos={setCurrentConsumption} />
            }
        </section>
        }

        {
          setAdditionalPackages.length == 1 &&
          <section className="ContainerConsumptions">
            <p className="section-title ">Mis paquetes adicionales</p>
            {
              setAdditionalPackages.map((consumo, i) =>(
                <ConsumptionCard consumo={consumo} key={`consumtion-card-2-${i}`}/>
              ))
            }
        </section>
        } 
        {
          setAdditionalPackages.length > 1 &&
          <section className="ContainerConsumptions SwiperConsumptionGraphic">
            <p className="section-title">Mis paquetes adicionales</p>
            {
              <ConsumtionCarousel consumos={setAdditionalPackages} />
            }
        </section>
        }
      </section>

      <section id="carruselEquiposContainer" className="DeviceCarouselContainer">
        <div id="carruselEquiposTitulo">
          <p className="section-title">Tienda en Línea</p>
        </div>
        <div className="swipper telcel-swipper-products">
          {
          equipos.length > 0 &&
          <EquipmentCarousel equipments={equipos} />
        }
        </div>
        

      </section>
    </>
  );
}
