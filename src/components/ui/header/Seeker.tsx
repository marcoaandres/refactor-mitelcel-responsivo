
export const Seeker = () => {
  return (
    <>
      <form role="search" className="MtHeader__search">
        <label className="sr-only">Buscar</label>
        <button
          type="button"
          className="icon__search"
          aria-label="Limpiar búsqueda"
        ></button>
        <input
          type="text"
          id="inputSearch"
          name="inputSearch"
          placeholder="Buscar"
        />
      </form>
      <div
        className="MtHeader__searchResults"
        id="searchResults"
        role="listbox"
        aria-label="Sugerencias de búsqueda"
        hidden
      >
        <div
          id="jsonsearchResults"
          data-results='[{"title":"Consumo","items":[{"label":"Consulta tu consumo","href":"#"}]},{"title":"Paquetes","items":[{"label":"Mas Datos","href":"#"},{"label":"Internet por tiempo","href":"#"},{"label":"Noches Sin Límite","href":"#"},{"label":"Viajero Internacional","href":"#"},{"label":"Regala paquetes o recargas","href":"#"}]},{"title":"Servicios","items":[{"label":"Servicios para mi línea","href":"#"}]},{"title":"Ayuda","items":[{"label":"TelcelBot","href":"#"},{"label":"Teléfono","href":"#"},{"label":"Centros de Atención","href":"#"},{"label":"Estatus de Servicio Técnico","href":"#"},{"label":"Preguntas frecuentes","href":"#"},{"label":"Reportar fallas","href":"#"}]},{"title":"Mi Cuenta","items":[{"subtitle":"Cuenta","items":[{"label":"Información personal","href":"#"},{"label":"Mis tarjetas guardadas","href":"#"},{"label":"Seguridad","href":"#"},{"label":"Asociación de cuentas","href":"#"},{"label":"Factura Telcel","href":"#"},{"label":"Mi Plan","href":"#"}]},{"subtitle":"Configuración de mi línea","items":[{"label":"Mis paquetes activos","href":"#"},{"label":"Mis servicios activos","href":"#"},{"label":"Notificaciones","href":"#"},{"label":"Pago de recibo Telmex","href":"#"}]}]}]'
        ></div>
      </div>
    </>
  );
};
