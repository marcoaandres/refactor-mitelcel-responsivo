import { ConsumoPlan } from "./consumption.interface";

export interface Detail {
    fechaCorte:                string;
    minIncluidos:              string;
    smsIncluidos:              string;
    datosIncluidos:            string;
    mostrarServiciosActivos:   boolean;
    plan5gActivo:              boolean;
    plan5gDescripcion:         string;
    clarovideoActivo:          boolean;
    claroVideoDescripcion:     string | null;
    claroDriveActivo:          boolean;
    claroDriveDescripcion:     null;
    claroMusicaActivo:         boolean;
    claroMusicaDescripcion:    null;
    netflixActivo:             boolean;
    netflixDescripcion:        null;
    disneyActivo:              boolean;
    disneyDescripcion:         string;
    disneyDescripcionPromo:    string;
    hboActivo:                 boolean;
    hboDescripcion:            string;
    youtubePremiumActivo:      boolean;
    youtubePremiumDescripcion: null;
    serviciosIncluidos:        null;
    consumoPlan:               ConsumoPlan;
}


export interface Message {
    categoria:      string;
    causer:         null;
    codigoError:    null;
    descripcion:    string;
    idTemplate:     string;
    nivel:          null;
    showIconoModal: boolean;
    status:         null;
    titulo:         string;
    vista:          string;
    metodo:         null;
}
