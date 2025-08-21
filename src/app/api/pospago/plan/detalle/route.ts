import { Detail } from '@/interfaces';
import { NextResponse } from 'next/server'

export async function GET() { 

  const detail: Detail = {
    "fechaCorte": "20 de marzo",
    "minIncluidos": "Ilimitado",
    "smsIncluidos": "Ilimitado",
    "datosIncluidos": "3.5 GB",
    "mostrarServiciosActivos": true,
    "plan5gActivo": false,
    "plan5gDescripcion": "Velocidad de red",
    "clarovideoActivo": false,
    "claroVideoDescripcion": null,
    "claroDriveActivo": false,
    "claroDriveDescripcion": null,
    "claroMusicaActivo": false,
    "claroMusicaDescripcion": null,
    "netflixActivo": false,
    "netflixDescripcion": null,
    "disneyActivo": true,
    "disneyDescripcion": "Activo",
    "disneyDescripcionPromo": "Suscripción Disney Premium Mix",
    "hboActivo": true,
    "hboDescripcion": "Con costo de $199.00",
    "youtubePremiumActivo": false,
    "youtubePremiumDescripcion": null,
    "serviciosIncluidos": null,
    "consumoPlan": {
        "datosIncluidos": "3.5 GB",
        "datosDisponibles": "3.5 GB",
        "fechaFinPlan": "15/09/2025",
        "paquetesPromo": null,
        "datosPromoIncluidos": "0 MB",
        "redesIncluidas": [
            "WhatsApp",
            "Facebook",
            "X",
            "Snapchat",
            "Instagram",
            "Uber"
        ]
    }
};

  if(detail){
    return NextResponse.json(detail);
  }else{
    return NextResponse.json({message: 'Detail not found'}, { status: 404 });
  }
}