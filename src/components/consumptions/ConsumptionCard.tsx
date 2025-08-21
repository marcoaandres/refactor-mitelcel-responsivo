import React from 'react'
import { ConsumtionBody } from './ConsumtionBody'
import { Consumo } from '@/interfaces';

interface Props{
  consumo: Consumo;
}

export const ConsumptionCard = ({consumo}: Props) => {
  return (
    <div className="ConsumptionCard">
        <div className="ConsumptionCard__name">
            <p className="ConsumptionCard__title">{consumo.nombreProducto}</p>
        </div>

        <ConsumtionBody consumo={consumo}/>

        <div className="ConsumptionCard__bottom">
            <p className="ConsumptionCard__legend">
            Faltan <strong>12 días</strong> para que venza tu paquete
            </p>
        </div>
    </div>
  )
}
