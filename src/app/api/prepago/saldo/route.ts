import { Balance } from '@/interfaces';
import { NextResponse } from 'next/server';

export async function GET() { 

  const balance: Balance = {
    "saldoDTO": {
        "saldoAmigo": 18.43,
        "saldoMix": 0,
        "saldoMixIlimitado": false,
        "vigencia": "26/08/2025",
        "saldos": [
            {
                "descripcion": "Saldo Amigo",
                "vigencia": "26/08/2025",
                "cantidad": "$18.43"
            }
        ],
        "fechaConsulta": "10.02 hrs. del 08/08/2025",
        "fechaLimite": null,
        "insuficiente": false,
        "expirado": false
    },
    "tipoCobro": "Optimo Plus Sin Frontera R09",
    "sorpresa": false,
    "saldoEntretenimiento": 0.0,
    "saldoEntretenimientoExpiracion": 0,
    "saldoEntretenimientoExpirado": false
  }

  if(balance){
    return NextResponse.json(balance);
  }else{
    NextResponse.json({message: 'Balance not found', status: 404})
  }
}