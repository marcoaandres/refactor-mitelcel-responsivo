import {  NextResponse } from 'next/server';

import { Schema } from '@/interfaces';

export async function GET() { 

  const schema: Schema = {
    "esquemaActual": "Optimo Plus Sin Frontera R09",
    "esquemas": [
        {
            "clave": "sinLimite",
            "nombre": "Amigo sin Limite",
            "descripcion": "Por que eres uno de los que no suelta el celular"
        },
        {
            "clave": "porSegundo",
            "nombre": "Amigo por Segundo",
            "descripcion": "Paga solo lo que hablas"
        }
    ],
    "isSaldoSuficiente": false
  }

  if(schema){
       return NextResponse.json(schema);
    }else{
       return NextResponse.json({ message: 'schema not found' }, { status: 404 });
    }
}