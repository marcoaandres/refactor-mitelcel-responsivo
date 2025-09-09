import type { Metadata } from "next";

import {
  AccessCard,
  Accordion,
  Breadcrumbs,
  CtaReturn,
} from '@/components';

export const metadata: Metadata = {
  title: "Mi Telcel | Mi cuenta",
  description: "",
};

export default async function NamePage() {
  return (
    <>
      <Breadcrumbs />
      <p className="section-title">Mi cuenta</p>
      <p className="section-subheading">Elige una opción:</p>

      <section className="AccessCardContainer">
        <div className="AccessCardContainer__cards">
          <AccessCard href="#" title="Información personal" />
          <AccessCard href="#" title="Mis tarjetas guardadas" />
          <AccessCard href="#" title="Mis números guardados" />

          <Accordion title="Seguridad">
            <AccessCard href="#" title="Contraseña" />
            <AccessCard href="#" title="NIP telefónico"/>
            <AccessCard href="#" title="PIN y PUK" />
          </Accordion>

          <Accordion title="Asociación de cuentas">
            <AccessCard href="#" title="Cuentas asociadas" />
            <AccessCard
              href="#"
              title="Cuentas en las que estoy asociado"
            />
          </Accordion>
        </div>
      </section>
      <div>

        <CtaReturn/>
      </div>
    </>
  );
}
