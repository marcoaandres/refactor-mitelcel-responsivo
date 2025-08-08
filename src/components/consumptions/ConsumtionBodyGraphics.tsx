'use client';

import { Consumo } from "@/interfaces";
import { parseConsumoGb } from '@/utilities';

interface Props{
  consumo: Consumo;
}

export const ConsumtionBodyGraphics = ({consumo}: Props) => {
  return (
    <div className="ConsumptionCard__hasGraph">
        <div className="ConsumptionCard__data">
            <div className="ConsumptionCard__data--text">
                <p className="ConsumptionCard__data--text__value">Incluidos</p>
                <p className="ConsumptionCard__data--text__unit">{parseConsumoGb(consumo.mbTotales)}</p>
            </div>
            <div className="ConsumptionCard__data--text">
                <p className="ConsumptionCard__data--text__value">Usados</p>
                <p className="ConsumptionCard__data--text__unit">{parseConsumoGb(consumo.mbUsados)}</p>
            </div>
        </div>
        <div
            className="ConsumptionCard__GraphContainer"
            data-availabledata="5 GB"
            data-totaldata="5 GB"
            data-percent="1"
            data-clave="DDMRCEP5HP"
        >
            <div className="ConsumptionCard__Graph" id="DDMRCEP5HP-graph">
            </div>
        </div>
    </div>
  );
}
