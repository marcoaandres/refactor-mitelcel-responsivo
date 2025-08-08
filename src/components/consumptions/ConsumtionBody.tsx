import { Consumo } from '@/interfaces';
import { ConsumtionBodyGraphics } from './ConsumtionBodyGraphics';
import { ConsumtionBodySimple } from './ConsumtionBodySimple';

interface Props{
  consumo: Consumo;
  position: string;
}

export const ConsumtionBody = ({consumo, position}: Props) => {
    if(position == "left"){
        return <ConsumtionBodyGraphics consumo={consumo} />
    }else{
        return <ConsumtionBodySimple consumo={consumo}/>
    }

}
