export interface Consumption {
    consumos:                Consumo[];
    historialCompartido?:     null;
    planIlimitadoInternet?:   boolean;
    fechaConsulta?:           string;
    internetSinFrontera?:     InternetSinFrontera;
    internetCompartido?:      InternetCompartido;
    tieneFacebookTwitter:    boolean;
    mbUsadosFacebookTwitter: number;
    tieneWhatsapp:           boolean;
    mbUsadosWhatsapp:        number;
    tieneClaroMusica?:        boolean;
    mbUsadosClaroMusica?:     number;
    paqueteRecomendado:      PaqueteRecomendado;
    paqueteRecomendadoExtra: PaqueteRecomendado;
    sumatoria:               Sumatoria;
    fechaActualizacion:      string;
    consumoPlan?:             ConsumoPlan;
}

export interface Consumo {
    clave:                   string;
    nombreProducto:          string;
    mbTotales:               number;
    mbUsados:                number;
    unidadMbUsados:          null;
    mbDisponibles:           number;
    unidad:                  null;
    mbPromocionales:         number;
    fechaActivacion:         number;
    fechaExpiracion:         number;
    porcentajeConsumido:     number;
    planIlimitado:           boolean;
    mostrarGraficaConsumo:   boolean;
    tipoPaquete:             string;
    whatsapp:                boolean;
    redSocial:               boolean;
    mbRedesSociales:         null | string;
    amigoInternet:           boolean;
    amigoSinLimite:          boolean;
    amigoSinLimitePrincipal: boolean;
    amigoSinLimiteBonus:     boolean;
    recurrente:              boolean;
    recurrenciaId:           null;
    recurrenciaReference:    null;
    horaActivacion:          string;
    horaExpiracion:          string;
    corpoMix:                boolean;
    infoExtra1:              string;
    infoExtra2:              string;
    smsContigoIncluidos:     number;
    vozContigoIncluidos:     number;
    promoDisney:             boolean;
    promoAmazon:             boolean;
    nombreOferta:            string;
}

export interface InternetSinFrontera {
    puedeCancelar:           boolean;
    clave:                   null;
    detalles:                null;
    packageActive:           boolean;
}

export interface InternetCompartido {
    paqueteActivo: boolean;
    master: boolean;
    sharedPercentage: number;
    puedeCancelar: boolean;
    consumoMaster: null;
    consumoBeneficiario: null;
    beneficiarios: null[];
    puedeAdministrarBeneficiarios: boolean;
    mbCompartidos: null;
}

export interface PaqueteRecomendado {
    clave:            null | string;
    datosIncluidos:   null | string;
    descripcion:      null | string;
    mostrarBanner:    boolean;
    nombre:           null | string;
    nombreOferta:     null | string;
    precio:           number | null;
    condicionesDeUso: null | string;
    url?:              null | string;
    vigencia:         null | string;
}

export interface PaqueteRecomendadoExtra {
    clave:            null | string;
    datosIncluidos:   null | string;
    descripcion:      null | string;
    mostrarBanner:    boolean;
    nombre:           null | string;
    nombreOferta:     null | string;
    precio:           number | null;
    condicionesDeUso: null | string;
    url:              null | string;
    vigencia:         null | string;
}

export interface Sumatoria {
    product:         string;
    porcentajeUso:   number;
    fechaExpiracion: string;
    mbDisponibles:   number;
    mbIncluidos:     number;
    mbUsados:        number;
}

export interface ConsumoPlan {
    datosIncluidos:         string;
    datosDisponibles:       string;
    fechaFinPlan:           string;
    paquetesPromo:          null;
    datosPromoIncluidos:    string;
    redesIncluidas:         string[];
}