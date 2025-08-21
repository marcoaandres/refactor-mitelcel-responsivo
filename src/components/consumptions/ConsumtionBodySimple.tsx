import { Consumo } from '@/interfaces';

interface Props{
  consumo: Consumo;
}

export const ConsumtionBodySimple = ({consumo}: Props) => {
  return (
    <div className="ConsumptionCard__center">
        <p className="ConsumptionCard__iLimit">Ilimitados</p>
        <p className="ConsumptionCard__iLimitNote">
        De lunes a domingo de 22:00 a 07:00 horas
        </p>
        <div className="ConsumptionCard__data--text">
        <p className="ConsumptionCard__data--text__value">Has usado</p>
        <p className="ConsumptionCard__data--text__unit">{consumo.mbUsados}</p>
        </div>
    </div>
  )
}
