import { ConsumptionCard, ConsumtionCarousel, EquipmentCarousel, PaymentInfo } from "@/components";
import { Balance, Consumption, Schema, Equipments, Detail } from "@/interfaces";


export default async function NamePage() {

  const API_URL = process.env.API_URL;

  if(!API_URL){
    return null;
  }

  const chargeSchema: Schema = await fetch(`${API_URL}/schema`)
  .then(resp => resp.json());

  const balance: Balance = await fetch(`${API_URL}/prepago/saldo`)
  .then(resp => resp.json());

  const paymentDetail: Detail = await fetch(`${API_URL}/pospago/plan/detalle`)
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
      <PaymentInfo data={ {chargeSchema, balance, paymentDetail, consumption} } />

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
