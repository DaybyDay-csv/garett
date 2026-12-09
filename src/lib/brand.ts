/**
 * BRAND — ÚNICA FUENTE DE IDENTIDAD DE LA TIENDA.
 *
 * Nombre comercial, entidad legal, dominio y email de contacto se leen de
 * aquí. Cambiar aquí, no en cada fichero: metas, JSON-LD, header/footer,
 * legales y checkout deben renderizar estos datos, nunca texto hardcodeado.
 *
 * Módulo puro: constantes sin efectos. Seguro para usar en el cliente y en
 * Cloudflare Functions (copiar a functions/ si una Function lo necesita).
 */

export const BRAND = {
  /** Nombre comercial de la tienda. */
  name: "Garett Beauty",
  /** Entidad legal titular del sitio. */
  legalName: "GARETT Sp. z o.o.",
  /** Dominio oficial del sitio. */
  domain: "garettespaña.es",
  /** URL base absoluta del sitio. */
  url: "https://garettespaña.es",
  /** Email público de contacto. */
  email: "info@garettespaña.es",
} as const;
