/**
 * Alle klantgegevens op één plek.
 * Per klant: dit bestand invullen + src/styles/tokens.css aanpassen.
 */
export const site = {
  /** Volledige URL zonder slash op het einde (nodig voor sitemap en canonical links) */
  url: 'https://bega-vloerwerken.be',
  /** workers.dev-adres van de Worker; de automatische klikronde test hier zolang de site niet live is */
  previewUrl: 'https://bega-vloerwerken.nick-c6f.workers.dev',
  name: 'BEGA Vloer- en Tegelwerken',
  /** Standaard SEO-omschrijving, per pagina te overschrijven */
  description: 'BEGA is uw specialist in vloer- en tegelwerken, terrassen, trapafwerking en badkamerrenovaties in Wuustwezel en omstreken.',
  locale: 'nl-BE',
  /** Standaard deelafbeelding (1200×630) in /public */
  ogImage: '/og-image.jpg',

  contact: {
    email: 'info@bega-vloerwerken.be',
    phone: '+32 478 35 23 76',
    /** Beide zaakvoerders, met hun eigen nummer */
    phones: [
      { name: 'Peter', number: '+32 478 35 23 76' },
      { name: 'Koen', number: '+32 499 25 51 09' },
    ],
    /** Laat leeg wat niet van toepassing is */
    address: {
      street: 'Westdoorn 2a',
      postalCode: '2990',
      city: 'Wuustwezel',
      country: 'BE',
    },
    vat: 'BE 0597.978.076',
  },

  /** Hoofdmenu. Volgorde = volgorde in de header. */
  nav: [
    { label: 'Home', href: '/' },
    { label: 'Over ons', href: '/over/' },
    { label: 'Diensten', href: '/diensten/' },
    { label: 'Contact', href: '/contact/' },
  ],

  /** Knop rechts in de header (optioneel, zet op null om te verbergen) */
  headerCta: null as { label: string; href: string } | null,

  socials: {
    facebook: '',
    instagram: '',
    linkedin: '',
  },

  /** Contactformulier */
  form: {
    /** Waar de aanvragen naartoe gaan */
    to: 'info@bega-vloerwerken.be',
    /**
     * Hoe de mail verstuurd wordt:
     * - 'smtp':  via de eigen mailbox van de klant (bv. MXroute). Wachtwoord = Secret SMTP_PASSWORD.
     * - 'brevo': via Brevo. API-sleutel = Secret BREVO_API_KEY.
     * - 'formspark': via Formspark, voor klanten waarvan we de mail niet beheren. Geen wachtwoord of DNS nodig,
     *   alleen het formulier-ID. De ontvangers stel je in Formspark zelf in ('to' en 'from' worden niet gebruikt).
     */
    provider: 'formspark' as 'smtp' | 'brevo' | 'formspark',
    /** Formulier-ID uit Formspark (niet geheim), alleen bij provider 'formspark' */
    formspark: { formId: 'cRLLsnPdw' },
    /**
     * Afzender. Bij smtp: het adres van de mailbox zelf (anders faalt SPF/DKIM).
     * Bij brevo: een geverifieerde afzender in Brevo.
     */
    from: { email: 'website@example.be', name: 'Website' },
    smtp: {
      /** Bij MXroute: de servernaam uit het MXroute-panel (bv. xxx.mxrouting.net) */
      host: 'mail.example.be',
      /** 465 = TLS (aanbevolen), 587 = STARTTLS */
      port: 465,
      username: 'website@example.be',
      /** Naam van de mailprovider voor de privacyverklaring (bv. 'MXroute') */
      providerName: 'MXroute',
    },
    /**
     * Turnstile site key (publiek), widget 'BEGA contactformulier' in Cloudflare.
     */
    turnstileSiteKey: '0x4AAAAAAHCBbV1svU5LRQkw',
  },

  /**
   * Bezoekersstatistieken gebeuren standaard via Cloudflare Web Analytics (zonder cookies,
   * automatisch ingevoegd door Cloudflare, aan te zetten per zone in het dashboard).
   * Google Analytics 4 en de Meta-pixel alleen als de klant het echt nodig heeft.
   * Allebei leeg = geen trackers en geen cookiebanner (standaard).
   * Eén ingevuld = cookiebanner verschijnt, het script laadt pas na toestemming.
   */
  analytics: {
    ga4Id: '',
    /** Meta-pixel-id. Ook de CSP in public/_headers aanvullen (zie CookieBanner.astro). */
    metaPixelId: '',
  },

  /**
   * Privacyverklaring: wordt automatisch opgebouwd uit de instellingen hierboven.
   * Hier alleen aanvullen wat niet af te leiden is.
   */
  privacy: {
    /** Datum van de laatste wijziging (JJJJ-MM-DD) */
    updated: '2026-12-26',
    /** Hoe lang berichten via het formulier bewaard worden. Afstemmen met de klant. */
    retention: 'maximaal 1 jaar. Klantgegevens en facturen bewaren we zolang dat wettelijk verplicht is',
    /** Ingesloten inhoud via <Embed> (laadt pas na een klik): 'youtube' en/of 'maps' */
    embeds: [] as ('youtube' | 'maps')[],
    /** Extra diensten die persoonsgegevens verwerken (bv. een boekingstool of een andere <Embed type="iframe">) */
    extraProcessors: [{ name: 'GEFIBO', purpose: 'boekhouding', url: '' }] as { name: string; purpose: string; url: string }[],
  },
};

export type Site = typeof site;
