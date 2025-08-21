import { Consumo } from '@/interfaces';
import { ConsumtionBodyGraphics } from './ConsumtionBodyGraphics';
import { ConsumtionBodySimple } from './ConsumtionBodySimple';

interface Props{
  consumo: Consumo;
}

export const ConsumtionBody = ({consumo}: Props) => {
    if(consumo.tipoPaquete != "NOCHESSINLIMITE"){
        return <ConsumtionBodyGraphics consumo={consumo} />
    }else{
        return <ConsumtionBodySimple consumo={consumo}/>
    }

}
