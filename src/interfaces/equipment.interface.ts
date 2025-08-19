export interface Equipments {
    equipos:    Equipment[];
}

export interface Equipment {
    sku:                  string;
    imagen:               string;
    marca:                string;
    modelo:               string;
    nombreComercial:      string;
    conAmigoKit:          string;
    precioNormal:         string;
    precioPromocion:      string;
    pricePerMonth:        string;
    colorDataNombre:      string;
    colorDataHexadecimal: string;
    capacidadUnit:        string;
    capacidadValue:       string;
    etiquetaLanzamiento:  boolean;
    etiquetaNuevo:        boolean;
    etiquetaPromocion:    boolean;
    etiquetaPreventa:     boolean;
    etiquetaProximamente: boolean;
    buenFin:              boolean;
    hotSale:              boolean;
    isFreeShipping:       boolean;
    includeGift:          boolean;
    url:                  string;
}

