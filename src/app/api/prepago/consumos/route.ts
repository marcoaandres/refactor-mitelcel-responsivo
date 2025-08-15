import { NextResponse } from 'next/server';

import { Consumption } from '@/interfaces';

export async function GET() { 

  const consumption: Consumption = {
    "consumos": [
        {
            "clave": "PA150",
            "nombreProducto": "Paquete Amigo Sin Limite 150",
            "mbTotales": 2560.0,
            "mbUsados": 1024.0,
            "unidadMbUsados": null,
            "mbDisponibles": 1552.9951171875,
            "unidad": null,
            "mbPromocionales": 0.0,
            "fechaActivacion": 1753986235000,
            "fechaExpiracion": 1756187999000,
            "porcentajeConsumido": 39,
            "planIlimitado": false,
            "mostrarGraficaConsumo": false,
            "tipoPaquete": "SINLIMITE",
            "whatsapp": true,
            "redSocial": true,
            "mbRedesSociales": "Datos Ilimitados",
            "amigoInternet": false,
            "amigoSinLimite": true,
            "amigoSinLimitePrincipal": true,
            "amigoSinLimiteBonus": false,
            "recurrente": false,
            "recurrenciaId": null,
            "recurrenciaReference": null,
            "horaActivacion": "12:23",
            "horaExpiracion": "23:59",
            "corpoMix": false,
            "infoExtra1": "",
            "infoExtra2": "",
            "smsContigoIncluidos": 0,
            "vozContigoIncluidos": 0,
            "promoDisney": false,
            "promoAmazon": true,
            "nombreOferta": "Paquete Amigo Sin Limite"
        }
    ],
    "tieneFacebookTwitter": false,
    "mbUsadosFacebookTwitter": 0.0,
    "tieneWhatsapp": false,
    "mbUsadosWhatsapp": 0.0,
    "tieneClaroMusica": false,
    "mbUsadosClaroMusica": 0.0,
    "paqueteRecomendado": {
        "clave": "PA150",
        "datosIncluidos": "2.5 GB",
        "descripcion": "Incluye datos para navegar en tus apps favoritas, y redes sociales ilimitadas.",
        "mostrarBanner": true,
        "nombre": "Amigo Sin Limite",
        "nombreOferta": "Paquete Amigo Sin Limite",
        "precio": 150.0,
        "condicionesDeUso": null,
        "url": "/paquetes/amigo-sin-limite",
        "vigencia": "25 días"
    },
    "paqueteRecomendadoExtra": {
        "clave": null,
        "datosIncluidos": null,
        "descripcion": null,
        "mostrarBanner": false,
        "nombre": null,
        "nombreOferta": null,
        "precio": null,
        "condicionesDeUso": null,
        "url": null,
        "vigencia": null
    },
    "sumatoria": {
        "product": "Suma",
        "porcentajeUso": 39,
        "fechaExpiracion": "25/08/2025 23:59:59",
        "mbDisponibles": 1553.0,
        "mbIncluidos": 2560.0,
        "mbUsados": 1007.0
    },
    "fechaActualizacion": "08/08/2025 10:02"
    }

    if(consumption){
        return NextResponse.json(consumption);
    }else{
        return NextResponse.json({ message: 'Consumption not found' }, { status: 404 });
    }

}