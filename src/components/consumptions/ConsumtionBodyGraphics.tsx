'use client';

import { Consumo } from "@/interfaces";
import { parseConsumoGb } from '@/utilities';
import { CircularProgressbarWithChildren, buildStyles  } from "react-circular-progressbar";
import RadialSeparators from "./RadialSeparators";

import 'react-circular-progressbar/dist/styles.css'; 
import "./graphicStyles.css";
interface Props{
  consumo: Consumo;
}

export const ConsumtionBodyGraphics = ({consumo}: Props) => {
  const { mbTotales, mbUsados, porcentajeConsumido } = consumo;
  const consumtionPercent = (100 - porcentajeConsumido);
  const availableData = mbTotales - mbUsados;
  const graphicFill = parseFloat(String(consumtionPercent));
  console.log({graphicFill})
  let graphicFillColor;

  if(graphicFill > 66 ){
    graphicFillColor = "green";
  }else if(graphicFill <= 66 && graphicFill > 32){
    graphicFillColor = "yellow";
  }else{
    graphicFillColor = "red";
  }

  return (
    <div className="ConsumptionCard__hasGraph">
        <div className="ConsumptionCard__data">
            <div className="ConsumptionCard__data--text">
                <p className="ConsumptionCard__data--text__value">Incluidos</p>
                <p className="ConsumptionCard__data--text__unit">{parseConsumoGb(mbTotales)}</p>
            </div>
            <div className="ConsumptionCard__data--text">
                <p className="ConsumptionCard__data--text__value">Usados</p>
                <p className="ConsumptionCard__data--text__unit">{parseConsumoGb(mbUsados)}</p>
            </div>
        </div>
        <div
            className="ConsumptionCard__GraphContainer"
        >
            <div className={`ConsumptionCard__Graph ConsumptionCard__Graph-${graphicFillColor} `} id="">
              <CircularProgressbarWithChildren
                value={consumtionPercent}
                strokeWidth={10}
                circleRatio={0.5}
                styles={buildStyles({
                  strokeLinecap: "butt",
                  rotation: 0.75,
                })}
              >
                <div className="InfoGraphicData_graphic-text">
                  <p className="InfoGraphicData_graphic-text__title">Te quedan</p>
                  <p className="InfoGraphicData_graphic-text__dataAvailable">{parseConsumoGb(availableData)}</p>
                </div>
                <p className="InfoGraphicData_graphic-percentageStart">0%</p>
                <p className="InfoGraphicData_graphic-percentageEnd">100%</p>
                <RadialSeparators
                  count={52}
                  style={{
                    background: "#fff",
                    width: "5px",
                    height: `${10}%`
                  }}
                />
              </CircularProgressbarWithChildren>
            </div>
        </div>
    </div>
  );
}
