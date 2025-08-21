export interface Schema {
    esquemaActual:     string;
    esquemas:          Esquema[];
    isSaldoSuficiente: boolean;
}

export interface Esquema {
    clave:       string;
    nombre:      string;
    descripcion: string;
}