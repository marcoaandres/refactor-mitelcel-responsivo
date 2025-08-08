export interface Balance {
    saldoDTO:                       SaldoDTO;
    tipoCobro:                      string;
    sorpresa:                       boolean;
    saldoEntretenimiento:           number;
    saldoEntretenimientoExpiracion: number;
    saldoEntretenimientoExpirado:   boolean;
}

export interface SaldoDTO {
    saldoAmigo:        number;
    saldoMix:          number;
    saldoMixIlimitado: boolean;
    vigencia:          string;
    saldos:            Saldo[];
    fechaConsulta:     string;
    fechaLimite:       null | string;
    insuficiente:      boolean;
    expirado:          boolean;
}

export interface Saldo {
    descripcion: string;
    vigencia:    string;
    cantidad:    string;
}