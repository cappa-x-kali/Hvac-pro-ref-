import type { Brand } from "./types";
import { MODELS } from "./models";

const g = (q: string) => `https://www.google.com/search?q=${encodeURIComponent(q)}`;

export const BRANDS: Brand[] = [
  {
    id: "moovair", name: "Moovair", color: "#64748B", origin: "Canada",
    types: ["mural", "central"],
    links: [
      { label: "Moovair — bibliothèque technique R-410A / R-454B", url: "https://www.moovair.com/en-ca/mtl/" },
      { label: "Moovair — Central-Moov R-454B : brochure 2025, combinaisons exactes", url: "https://moovair.com/wp-content/uploads/Moovair_Brochure_Central-Moov_454B_MOOVAIR_R454B_2025_06_V2.pdf" },
      { label: "Moovair — dessin de soumission unité intérieure 36 000 BTU/h CHMA (FR/EN)", url: "https://moovair.com/wp-content/uploads/SUB_M_CHMA36_1_IC1_EN_FR.pdf" },
      { label: "Moovair — assistance technique", url: "https://www.moovair.com/technical-support/" },
      { label: "Moovair — manuels d’utilisation", url: "https://www.moovair.com/operation-manuals/" },
      { label: "Moovair — catalogue canadien (FR)", url: "https://www.moovair.com/fr-ca/produits/" },
      { label: "Moovair — commandes et interfaces", url: "https://www.moovair.com/en-ca/dealer_metal_categories/controls-en-ca/" },
    ],
    // Aucun jeu de codes constructeur validé pour cette marque.
    codeSets: { mural: [], central: [] },
  },
  {
    id: "mitsubishi", name: "Mitsubishi Electric", color: "#E60012", origin: "Japon",
    types: ["mural", "central"], serial: "mitsubishi",
    links: [
      { label: "Mitsubishi Tech Info Canada (manuels)", url: "https://www.mitsubishitechinfo.ca" },
      { label: "MyLinkDrive (documentation US)", url: "https://www.mylinkdrive.com" },
      { label: "Mitsubishi Electric Canada", url: "https://www.mitsubishielectric.ca" },
      { label: "Mitsubishi Canada – documentation série GS", url: "https://www.mitsubishitechinfo.ca/item/MS%28Y%29%28Z%29-GS%2A%2ANA" },
      { label: "Mitsubishi Canada – familles extérieures R-454B", url: "https://www.mitsubishitechinfo.ca/content/m-series-r454b-systems-r410a-outdoor" },
      { label: "Mitsubishi Canada – service FX R-454B", url: "https://www.mitsubishitechinfo.ca/item/MUZ-FX06_24NLHZ2-CA1" },
      { label: "Mitsubishi Canada – service HX R-454B", url: "https://www.mitsubishitechinfo.ca/item/MUZ-HX09_24NLH2-CA1" },
      { label: "Mitsubishi Canada – service JX R-454B", url: "https://www.mitsubishitechinfo.ca/item/MUZ-JX09_12WLH-CA1" },
    ],
    codeSets: { mural: ["mitsubishi", "mitsubishi-blink"], central: ["mitsubishi"] },
  },
  {
    id: "daikin", name: "Daikin", color: "#0097E0", origin: "Japon",
    types: ["mural", "central"], serial: "goodman",
    links: [
      { label: "Daikin Comfort — documentation", url: "https://daikincomfort.com/resource-center" },
      { label: "Daikin AC — documentation technique", url: "https://daikinac.com/resource-center" },
    ],
    codeSets: { mural: ["daikin"], central: ["goodman-furnace", "copeland"] },
  },
  {
    id: "fujitsu", name: "Fujitsu", color: "#C8102E", origin: "Japon",
    types: ["mural"],
    links: [
      { label: "Fujitsu General Canada", url: "https://www.fujitsu-general.com/ca/" }, { label: "Fujitsu — catalogue VRF Airstage (archive)", url: "https://www.fujitsu-general.com/us/resources/pdf/support/downloads/AirstageCatalog.pdf" },
      { label: "Airstage (documentation technique)", url: "https://www.airstagehvac.com" },
    ],
    codeSets: { mural: ["fujitsu"] },
  },
  {
    id: "lg", name: "LG", color: "#A50034", origin: "Corée du Sud",
    types: ["mural"], serial: "lg",
    links: [
      { label: "LG US - brochure HSV5 (LS090/120/180HSV5)", url: "https://lghvac.com/resource-service?filename=PB_Single_Multi_DFS_Systems.pdf" },
      { label: "LG HVAC — bibliothèque technique (US)", url: "https://lghvac.com/resources" },
      { label: "Support LG Canada", url: "https://www.lg.com/ca_en/support/" },
      { label: "LG Canada — catalogue et archives (FR)", url: "https://www.lgdfs.ca/fr/productliterature" },
      { label: "LG Canada — product literature and archives (EN)", url: "https://www.lgdfs.ca/en/productliterature" },
      { label: "LG US — manuel installation HSV5 (LS090/120/181HSV5)", url: "https://legacy.lghvac.com/resource-service?filename=IM_SZ_HighEff_WallMount_HSV5.pdf" },
      { label: "LG US — manuel ingénierie MEGA HEV2/HFV3/HXV2", url: "https://media.us.lg.com/m/52b3b1212679c79b/original/EM_SZ_Wall_Mounted_HEV2_HFV3_HXV2-pdf.pdf" },
    ],
    codeSets: { mural: ["lg"] },
  },
  {
    id: "samsung", name: "Samsung", color: "#1428A0", origin: "Corée du Sud",
    types: ["mural"], serial: "samsung",
    links: [{ label: "Samsung WindFree 2.0e - paires officielles", url: "https://www.samsunghvac.com/single-zone-high-wall-systems/RAC-WindFree-2e" },
      { label: "Samsung HVAC", url: "https://www.samsunghvac.com" },
      { label: "Samsung HVAC — documents techniques", url: "https://www.samsunghvac.com/downloads" },
      { label: "Support Samsung Canada", url: "https://www.samsung.com/ca/support/" },
    ],
    codeSets: { mural: ["samsung"] },
  },
  {
    id: "gree", name: "Gree", color: "#0067B1", origin: "Chine",
    types: ["mural", "central"],
    links: [
      { label: "Gree Comfort — manuels par modèle", url: "https://www.greecomfort.com/system-documentation/" },
    ],
    codeSets: { mural: ["gree"], central: ["gree"] },
  },
  {
    id: "midea", name: "Midea", color: "#0072CE", origin: "Chine",
    types: ["mural", "central"],
    links: [
      { label: "Midea Canada", url: "https://www.midea.com/ca" },
      { label: "Midea HVAC — documentation technique", url: "https://www.mideacomfortna.ca/resources.html" },
      { label: "Midea Building Tech — bibliothèque technique nord-américaine R-454B (M152H, X16H)", url: "https://hvac.midea.com/resource/literature_air_conditioner/" },
      { label: "Midea Canada — assistance et pièces", url: "https://www.midea.com/ca/support" },
    ],
    codeSets: { mural: ["midea"] },
  },
  {
    id: "senville", name: "Senville", color: "#00A3E0", origin: "Canada (plateforme Midea)", oem: "Midea",
    types: ["mural"],
    links: [
      { label: "Senville Canada — manuels FR/EN", url: "https://senville.ca/pages.php?pageid=12" },
      { label: "Senville — manuels R-454B", url: "https://senville.com/r454b-manuals/" },
      { label: "Senville — manuels de service par série", url: "https://help.senville.com/support/solutions/folders/151000555775" },
      { label: "Senville — identification du modèle (FR)", url: "https://help.senville.com/fr/support/solutions/articles/151000236612-comment-trouver-mon-num%C3%A9ro-de-mod%C3%A8le-et-le-bon-manuel-" },
      { label: "Senville AURA — manuels par génération (FR)", url: "https://help.senville.com/fr/support/solutions/articles/151000217575-manuels-d-installation-et-d-entretien-de-la-s%C3%A9rie-aura" },
      { label: "Senville LETO — manuels par génération (FR)", url: "https://help.senville.com/fr/support/solutions/articles/151000217313-manuels-d-installation-et-d-entretien-de-la-s%C3%A9rie-leto" },
      { label: "Senville R-410A — manuels de service", url: "https://help.senville.com/en/support/solutions/articles/151000217573-r410a-service-manuals" },
      { label: "Senville — guide des diamètres de tuyauterie (FR)", url: "https://help.senville.com/fr/support/solutions/articles/151000222832-comment-choisir-le-bon-ensemble-de-tuyauterie-pour-votre-syst%C3%A8me-senville" },
      { label: "Centre d'aide Senville", url: "https://help.senville.com" },
    ],
    codeSets: { mural: ["midea"] },
  },
  {
    id: "carrier", name: "Carrier", color: "#1891F6", origin: "États-Unis",
    types: ["mural", "central"], serial: "carrier", oem: "Midea (muraux Performance)",
    links: [
      { label: "Carrier - manuel de service 38MURA", url: "https://www.shareddocs.com/hvac/docs/1009/Public/0C/SG-38MURA-02.pdf" },
      { label: "Carrier Canada - catalogue 38MURA High Heat / 40MUAA", url: "https://www.shareddocs.com/hvac/docs/1010/Public/0C/01-DLS-021-CA-01.pdf" },
      { label: "Carrier Canada", url: "https://www.carrier.com/residential/en/ca/" },
      { label: "Carrier — documentation par modèle (CA FR)", url: "https://www.carrier.com/residential/fr/ca/homeowner-resources/product-literature/" },
      { label: "Carrier — documentation par modèle (CA EN)", url: "https://www.carrier.com/residential/en/ca/homeowner-resources/product-literature/" },
      { label: "Carrier — bibliothèque technique (US)", url: "https://www.carrier.com/us/en/product-documents/" },
    ],
    codeSets: { mural: ["midea"], central: ["carrier-furnace", "copeland"] },
  },
  {
    id: "bryant", name: "Bryant", color: "#D52B1E", origin: "États-Unis (groupe Carrier)",
    types: ["mural", "central"], serial: "carrier",
    links: [
      { label: "Bryant - Preferred 38MURA High Heat / 40MUAA", url: "https://www.shareddocs.com/hvac/docs/1010/Public/01/01-DLS-021-BR-01.pdf" },{ label: "Bryant", url: "https://www.bryant.com" }, { label: "Bryant Canada — documents par modèle (FR)", url: "https://www.bryant.com/fr/ca/current-owners/document-search/" }, { label: "Bryant Canada — documents par modèle (EN)", url: "https://www.bryant.com/en/ca/current-owners/document-search/" }],
    codeSets: { mural: ["midea"], central: ["carrier-furnace", "copeland"] },
  },
  {
    id: "toshiba", name: "Toshiba-Carrier", color: "#E50012", origin: "Japon",
    types: ["mural"],
    links: [
      { label: "Toshiba-Carrier (Carrier Canada)", url: "https://www.carrier.com/residential/en/ca/products/ductless-mini-splits/" },
    ],
    codeSets: { mural: ["toshiba"] },
  },
  {
    id: "panasonic", name: "Panasonic", color: "#0041C0", origin: "Japon",
    types: ["mural"],
    links: [{ label: "Panasonic - manuel de service XE WKUA (Canada / USA)", url: "https://iaq.na.panasonic.com/hubfs/PCI%20IAQ%20-%20North%20America%20US/Resources/XE18WKUA%20Service%20Manual%20%28PDF%29.pdf?hsLang=en" }, { label: "Panasonic Canada — HVAC", url: "https://na.panasonic.ca/indoor-air-quality/hvac/mini-split" }, { label: "Panasonic Canada — centre de manuels", url: "https://help.panasonic.ca/pw/support/OperatingInstructions.aspx?lang=en" }, { label: "RE9SKUA — fiches, manuels et pièces", url: "https://na.panasonic.ca/indoor-air-quality/hvac/mini-split/single-split-system-wall-mounted-heat-pump" }, { label: "RE18SKUA — fiches et manuels", url: "https://na.panasonic.ca/indoor-air-quality/hvac/mini-split/single-split-system-wall-mounted-heat-pump-1" }, { label: "E18SD3UA — manuel de service (EN)", url: "https://panasonic.ca/brochures/EN/housing/heating-ac/ac_E18SD3UA_Service_Manual_en.pdf" }],
    codeSets: { mural: ["panasonic"] },
  },
  {
    id: "hitachi", name: "Hitachi", color: "#E60027", origin: "Japon (JCI-Hitachi)",
    types: ["mural"],
    links: [{ label: "Hitachi Air Conditioning", url: "https://www.hitachiaircon.com" }],
    codeSets: { mural: ["hitachi"] },
  },
  {
    id: "bosch", name: "Bosch", color: "#EA0016", origin: "Allemagne", oem: "Midea (Climate 5000)",
    types: ["mural", "central"],
    links: [
      { label: "Bosch - spécifications BOVB20 / BVA20", url: "https://www.bosch-homecomfort.com/us/media/country_pool/documents/downloads-for-bosch-products/bosch_ids_bovb20_product_specification_02.2023.pdf" },
      { label: "Bosch - IDS 2.0 BOVA/BVA, manuel de service", url: "https://www.bosch-homecomfort.com/ca/media/country_pool/service/technical_guides/bosch_ids2.0_bova-bva_service_manual_external_rev3.pdf" },{ label: "Bosch Home Comfort Canada", url: "https://www.bosch-homecomfort.com/ca/" }, { label: "Bosch Canada — manuels thermopompes", url: "https://www.bosch-homecomfort.com/ca/en/residential/technical-documentation/manuals/heating-and-cooling-heat-pump-systems/" }, { label: "Bosch USA — bulletins de service", url: "https://www.bosch-homecomfort.com/us/en/residential/technical-documentation/service-bulletins/heating-and-cooling-heat-pump-systems/air-conditioning-air-sourced-heat-pump-systems-service-bulletins/" }],
    codeSets: { mural: ["midea"], central: ["copeland", "furnace-generic"] },
  },
  {
    id: "cooperhunter", name: "Cooper & Hunter", color: "#2E7D32", origin: "É.-U. (plateforme Gree)", oem: "Gree",
    types: ["mural"],
    links: [{ label: "Cooper & Hunter", url: "https://www.cooperandhunter.us" }, { label: "Cooper & Hunter — PTAC", url: "https://cooperandhunter.us/support/ptac" }, { label: "Cooper & Hunter — documentation Olivia CH-B06MOLVWM-230VI", url: "https://cooperandhunter.us/support/single-zone/ch-b06molvwm-230vi" }, { label: "Cooper & Hunter — documentation CH-R60LCU-230VO", url: "https://cooperandhunter.us/support/single-zone/ch-r60lcu-230vo" }, { label: "Cooper & Hunter — documentation multizone CH-R48MES-230VO", url: "https://cooperandhunter.us/support/multi-zone-residential/ch-r48mes-230vo" }],
    codeSets: { mural: ["gree"] },
  },
  {
    id: "tosot", name: "Tosot", color: "#00897B", origin: "Marque Gree", oem: "Gree",
    types: ["mural"],
    links: [{ label: "TOSOT - fiche TWH18AT19D6D", url: "https://www.tosotcomfort.com/_files/ugd/6915f5_19645689c0ee4fa8a7d6da1f22d697d7.pdf?index=true" }, { label: "TOSOT USA — unités murales", url: "https://tosotcomfort.com/products/wall-mounted" }, { label: "TOSOT USA — multizones", url: "https://tosotcomfort.com/products/multi-zone-condenser" }, { label: "TOSOT USA — gainables", url: "https://tosotcomfort.com/products/slim-duct" }, { label: "TOSOT USA — archives et pièces", url: "https://tosotcomfort.com/resources" }, { label: "TOSOT USA — cassettes 8 voies", url: "https://tosotcomfort.com/products/8-way-cassette" }],
    codeSets: { mural: ["gree"] },
  },
  {
    id: "lennox", name: "Lennox", color: "#E31837", origin: "États-Unis",
    types: ["mural", "central"], serial: "lennox",
    links: [{ label: "Lennox - manuel de service MHA / MWHA", url: "https://tech.lennoxintl.com/C03e7o14l/VIu12Ch2uV/corp1913-l8a.pdf" },
      { label: "Lennox", url: "https://www.lennox.com" },
      { label: "Lennox PROs — bibliothèque technique", url: "https://www.lennoxpros.com/documentlibrary" },
      { label: "Lennox PROs — outils techniques", url: "https://m.lennoxpros.com/partner-resources/technical" },
    ],
    codeSets: { central: ["lennox", "copeland"] },
  },
  {
    id: "trane", name: "Trane", color: "#D71920", origin: "États-Unis",
    types: ["mural", "central"], serial: "trane",
    links: [{ label: "Trane - fiche 4MXW27 / 4TXK27", url: "https://www.trane.com/content/dam/Trane/Commercial/global/products-systems/equipment/ductless/Single-Zone/R%20Series/27%20SEER%209-24MBH.pdf" }, { label: "Trane résidentiel", url: "https://www.trane.com/residential/en/" }, { label: "Trane — manuels utilisateur", url: "https://www.trane.com/residential/en/resources/owners-guides/" }],
    codeSets: { central: ["trane-furnace", "copeland"] },
  },
  {
    id: "americanstandard", name: "American Standard", color: "#003F7D", origin: "États-Unis (Trane)",
    types: ["central"], serial: "trane",
    links: [{ label: "American Standard Air", url: "https://www.americanstandardair.com" }, { label: "American Standard — manuels utilisateur", url: "https://www.americanstandardair.com/resources/owners-support/" }],
    codeSets: { central: ["trane-furnace", "copeland"] },
  },
  {
    id: "goodman", name: "Goodman", color: "#00539B", origin: "États-Unis (Daikin)",
    types: ["central"], serial: "goodman",
    links: [{ label: "Goodman — documentation", url: "https://www.goodmanmfg.com" }, { label: "Goodman — bibliothèque technique", url: "https://www.goodmanmfg.com/support/literature-library" }],
    codeSets: { central: ["goodman-furnace", "copeland"] },
  },
  {
    id: "amana", name: "Amana", color: "#C8102E", origin: "États-Unis (Daikin)",
    types: ["central"], serial: "goodman",
    links: [{ label: "Amana HAC", url: "https://www.amana-hac.com" }, { label: "Amana — bibliothèque technique", url: "https://www.amana-hac.com/resources/literature-library" }],
    codeSets: { central: ["goodman-furnace", "copeland"] },
  },
  {
    id: "rheem", name: "Rheem", color: "#E03C31", origin: "États-Unis",
    types: ["central"], serial: "rheem",
    links: [{ label: "Rheem", url: "https://www.rheem.com" }, { label: "Rheem — documentation résidentielle", url: "https://www.rheem.com/professionals/residential-heating-and-cooling/resources/" }, { label: "Rheem — documentation commerciale", url: "https://www.rheem.com/professionals/commercial-heating-and-cooling/product-documentation/" }],
    codeSets: { central: ["rheem-furnace", "copeland"] },
  },
  {
    id: "ruud", name: "Ruud", color: "#004B87", origin: "États-Unis (Rheem)",
    types: ["central", "mural"], serial: "rheem",
    links: [{ label: "Ruud", url: "https://www.ruud.com" }, { label: "Ruud — documentation commerciale", url: "https://www.ruud.com/commercial-resource-center/" }, { label: "Ruud — brochures Endeavor", url: "https://www.ruud.com/endeavor/" }, { label: "Ruud — Floating Air multizone R-454B (manuel de service)", url: "https://media.ruud.com/blobazrheem/wp-content/uploads/sites/2/2025/07/961101405_01-Floating-Air-MZ-Service-Manual-R-454B-3.pdf" }, { label: "Ruud — ressources professionnelles", url: "https://www.ruud.com/hvactools/" }],
    codeSets: { central: ["rheem-furnace", "copeland"] },
  },
  {
    id: "york", name: "York", color: "#005EB8", origin: "États-Unis (JCI)",
    types: ["mural", "central"], serial: "york",
    links: [{ label: "York - catalogue Mini-Split X et Z", url: "https://files.hvacnavigator.com/p/2020%20mini%20split%20catalog_york.pdf" }, { label: "York", url: "https://www.york.com" }, { label: "York — ressources professionnelles commerciales", url: "https://www.york.com/services-and-support/professional-services" }, { label: "York — support technique commercial", url: "https://www.york.com/national-accounts/tech-corner" }],
    codeSets: { central: ["york-furnace", "copeland"] },
  },
  {
    id: "keeprite", name: "KeepRite", color: "#00843D", origin: "Canada (ICP / Carrier)",
    types: ["mural", "central"], serial: "icp",
    links: [{ label: "ProComfort - DLCSRA / DLFSHA (compatibilité et données électriques)", url: "https://www.shareddocs.com/hvac/docs/1011/Public/0E/328-39-0484-01.pdf" }, { label: "Recherche externe non validée : Rechercher documentation KeepRite", url: g("KeepRite installation instructions pdf") }, { label: "ICP — portail professionnel HVACpartners (connexion requise)", url: "https://hvacpartners.com/" }],
    codeSets: { central: ["furnace-generic", "copeland"] },
  },
  {
    id: "tempstar", name: "Tempstar", color: "#E87722", origin: "ICP / Carrier",
    types: ["mural", "central"], serial: "icp",
    links: [{ label: "QuietComfort - DLCSRA / DLFSHA (compatibilité et données électriques)", url: "https://www.shareddocs.com/hvac/docs/1011/Public/09/328-22-0484-01.pdf" }, { label: "Tempstar", url: "https://www.tempstar.com" }, { label: "ICP — portail professionnel HVACpartners (connexion requise)", url: "https://hvacpartners.com/" }],
    codeSets: { central: ["furnace-generic", "copeland"] },
  },
  {
    id: "napoleon", name: "Napoleon", color: "#B71C1C", origin: "Canada",
    types: ["central"],
    links: [{ label: "Napoleon - données NS18 / NPFX (2021)", url: "https://www.napoleon.com/sites/default/files/hvac_products/Heat-Pump-Air-Handler-Brochure-EN-v.17.pdf" }, { label: "Napoleon — chauffage et climatisation", url: "https://www.napoleon.com" }, { label: "Napoleon Canada — ressources professionnelles", url: "https://www.napoleon.com/en/ca/heating-cooling/support/hvac-professionals-support-center" }],
    codeSets: { central: ["furnace-generic", "copeland"] },
  },
  {
    id: "arcoaire", name: "Arcoaire", color: "#1565C0", origin: "ICP / Carrier (É.-U.)",
    types: ["mural"],
    links: [
      { label: "Arcoaire - catalogue DuraComfort DLFSHA / DLCSRA", url: "https://www.shareddocs.com/hvac/docs/1011/Public/0C/328-32-0499-00.pdf" },{ label: "Site officiel Arcoaire", url: "https://www.arcoaire.com" }, { label: "Recherche externe non validée : Manuels Arcoaire (recherche PDF)", url: g("Arcoaire thermopompe manuel installation pdf") }, { label: "ICP — portail professionnel HVACpartners (connexion requise)", url: "https://hvacpartners.com/" }],
    codeSets: { mural: ["midea"] },
  },
  {
    id: "durastar", name: "DuraStar", color: "#E65100", origin: "É.-U. (plateforme Midea/Gree selon série)",
    types: ["mural"],
    links: [{ label: "DuraStar - soumission cassette DRAL0612F2A", url: "https://www.durastar.com/wp-content/uploads/fileimport/media/DRAL0612F2A_DRA1U09S2A%20Submittal%20V1.0%201024.pdf" }, { label: "DuraStar — catalogue et recherche par modèle", url: "https://www.durastar.com/products/" }, { label: "DuraStar — assistance technique et demandes de documentation", url: "https://www.durastar.com/contact/" }],
    codeSets: { mural: ["midea"] },
  },
  {
    id: "general", name: "General (Airstage)", color: "#C8102E", origin: "Japon — Fujitsu General",
    types: ["mural"],
    links: [{ label: "Site officiel General (Airstage)", url: "https://www.fujitsu-general.com/ca/" }, { label: "Recherche externe non validée : Manuels General (Airstage) (recherche PDF)", url: g("General (Airstage) thermopompe manuel installation pdf") }],
    codeSets: { mural: ["fujitsu"] },
  },
  {
    id: "elios", name: "Elios", color: "#00838F", origin: "Québec (distribution)",
    types: ["mural", "central"],
    links: [
      { label: "Elios Canada — gamme et brochures FR", url: "https://www.eliospro.com/fr-ca/gamme-produits-elios/" },
      { label: "Elios Canada — gamme et brochures EN", url: "https://www.eliospro.com/en-ca/elios-product-line/" },
      { label: "Elios — assistance", url: "https://www.eliospro.com/fr-ca/contactez-nous/" },
      { label: "Elios — Applied AHU", url: "https://www.eliospro.com/fr-ca/applied-ahu/" },
      { label: "Elios — fiche E25 DEA18HOM25230X3", url: "https://eliosprotech.com/wp-content/uploads/2025/07/SUB_E_O18HOM_0_E25.pdf" },
      { label: "Elios — tableau de combinaisons TAB_E_MZCBEX_3", url: "https://eliosprotech.com/wp-content/uploads/2026/02/TAB_E_MZCBEX_3_EN_FR.pdf" },
    ],
    codeSets: { mural: ["midea"], central: [] },
  },
  {
    id: "zephyr", name: "Zephyr", color: "#5E35B1", origin: "Canada (distribution)",
    types: ["mural"],
    links: [
      { label: "Zephyr — distributeur officiel TTI, accès documentation", url: "https://tticlimatisation.com/" },
      { label: "Zephyr — disponibilité des pièces et renseignements techniques", url: "https://tticlimatisation.com/politique-pieces" },
    ],
    codeSets: { mural: ["midea"] },
  },
  {
    id: "sharp", name: "Sharp", color: "#D32F2F", origin: "Japon",
    types: ["mural"],
    links: [
      { label: "Bibliothèque Sharp Amérique du Nord", url: "https://global.sharp/smartapp/air/support/airconmanual/" },
      { label: "Manuel de service ZU1/ZHU1", url: "https://sharphvac.ca/wp-content/uploads/2025/04/SM-ZU1-ZHU1.pdf" },
      { label: "Installation ZU/ZHU1/BU", url: "https://sharphvac.ca/wp-content/uploads/2025/04/IM-SHARP-AY-XP-AY-XPCZU-ZHU1-BU.pdf" },
      { label: "Utilisation ZU/ZHU/BU", url: "https://sharphvac.ca/wp-content/uploads/2025/04/OM-SHARP-ZU-ZHU-BU.pdf" },
      { label: "Caractéristiques ZU1 (FR)", url: "https://sharphvac.ca/thermopompes/serie-zu1/" },
      { label: "Caractéristiques ZHU/ZHU1", url: "https://sharphvac.ca/en/thermopompes/series-zhu-zhu1/" },
    ],
    codeSets: { mural: ["midea"] },
  },
  {
    id: "directair", name: "Direct Air", color: "#0277BD", origin: "Québec (distribution)",
    types: ["mural"],
    links: [{"label": "Catalogue Direct Air (FR)", "url": "https://directairhvac.com/fr/direct-air-products/"}, {"label": "Brochures Direct Air (FR)", "url": "https://directairhvac.com/fr/brochures/"}, {"label": "Brochures Direct Air (EN)", "url": "https://directairhvac.com/brochures/"}, {"label": "Climatiseurs DIR — caractéristiques (FR)", "url": "https://directairhvac.com/fr/ductless-system/air-conditioner/"}, {"label": "Assistance Direct Air", "url": "https://directairhvac.com/fr/contact/"}],
    codeSets: { mural: ["midea"] },
  },
  {
    id: "forestair", name: "ForestAir", color: "#2E7D32", origin: "Québec (distribution)",
    types: ["mural"],
    links: [{ label: "ForestAir FA-H09/12-A20TL — installation et utilisation (FR)", url: "https://www.forestair.ca/images/E-20_Mini_Split/FORESTAIR-MANUAL-HP-FAH09A20TL-FAH12A20TL-FR-WEB.pdf" }],
    codeSets: { mural: ["gree"] },
  },
  {
    id: "canair", name: "Canair", color: "#C62828", origin: "Canada (distribution)",
    types: ["mural", "central"],
    links: [{ label: "Canair — catalogue officiel et fiches produits (FR)", url: "https://www.canair.com/fr/thermopompes-et-climatiseurs" }, { label: "Canair — réseau et politique de pièces et réparation", url: "https://www.canair.com/fr/detaillants" }],
    codeSets: { mural: ["midea"] },
  },
  {
    id: "kinghome", name: "Kinghome", color: "#283593", origin: "Plateforme Gree",
    types: ["mural", "central"],
    links: [{ label: "Kinghome Ultranixx ECO - soumission", url: "https://kinghomecanada.com/wp-content/uploads/2026/03/Submittal-UltranixxECO-KCAC36FIKD36UXO.pdf" }, { label: "Kinghome Ultranixx 48K - soumission", url: "https://kinghomecanada.com/wp-content/uploads/2026/01/Submittal-Ultranixx-48K-A-Coil-KCAC48HNHAKU60UXO.pdf" },
      { label: "Kinghome Canada — bibliothèque technique", url: "https://kinghomecanada.com/media-center-technical-documents/" },
      { label: "Kinghome — Ultranixx KU36UHO / KU60UHO", url: "https://kinghomecanada.com/ultranixx/" },
      { label: "Kinghome — Rooftop (commercial)", url: "https://kinghomecanada.com/rooftop/" },
      { label: "Kinghome — Monobloc air-eau", url: "https://kinghomecanada.com/monobloc/" },
      { label: "Kinghome — Ultra Heat GMV / VRF", url: "https://kinghomecanada.com/ultra-heat-gmv/" },
      { label: "Kinghome — ressources graphiques officielles", url: "https://kinghomecanada.com/media-center-marketing-materiels/" },
    ],
    codeSets: { mural: ["gree"] },
  },
  {
    id: "acd", name: "ACD", color: "#455A64", origin: "Canada (distribution)",
    types: ["mural"],
    links: [
      { label: "Flexx OTP-F — archives (discontinué)", url: "https://www.ouellet.com/fr-ca/produits/otp-f.aspx" },
      { label: "Champagne OTP-C — archives (discontinué)", url: "https://www.ouellet.com/fr-ca/produits/otp-c.aspx" },
      { label: "Olympia OTP-O — archives (discontinué)", url: "https://www.ouellet.com/fr-ca/produits/otp-o.aspx" },
      { label: "Eagle OTP-E — archives (discontinué)", url: "https://www.ouellet.com/fr-ca/produits/otp-e.aspx" },
      { label: "Harmony — brochure ACD", url: "https://www.ouellet.com/ouellet.com/files/8a/8a100e23-b1f8-4187-baa7-e9bfa2686cb5.pdf" },
      { label: "Myriad Plus — brochure ACD", url: "https://www.ouellet.com/ouellet.com/files/75/753b0861-eb4b-4032-9c11-2c33b879f53b.pdf" },
    ],
    codeSets: { mural: ["midea"] },
  },
  {
    id: "comfortmaker", name: "Comfortmaker", color: "#F57C00", origin: "ICP / Carrier",
    types: ["mural"],
    links: [{ label: "SoftSound - DLCSRA / DLFSHA (compatibilité et données électriques)", url: "https://www.shareddocs.com/hvac/docs/1011/Public/05/328-42-0484-01.pdf" }, { label: "Site officiel Comfortmaker", url: "https://www.comfortmaker.com" }, { label: "Recherche externe non validée : Manuels Comfortmaker (recherche PDF)", url: g("Comfortmaker thermopompe manuel installation pdf") }, { label: "ICP — portail professionnel HVACpartners (connexion requise)", url: "https://hvacpartners.com/" }],
    codeSets: { mural: ["midea"] },
  },
  {
    id: "ameristar", name: "Ameristar", color: "#1E88E5", origin: "Trane Technologies",
    types: ["mural"],
    links: [{ label: "Site officiel Ameristar", url: "https://www.ameristarhvac.com" }, { label: "Ameristar — fiches produits et ressources professionnelles", url: "https://ameristarhvac.com/professional-resources/" }],
    codeSets: { mural: ["midea"] },
  },
  {
    id: "haxxair", name: "Haxxair", color: "#6A1B9A", origin: "Canada (distribution)",
    types: ["mural"],
    links: [{ label: "Recherche externe non validée : Manuels Haxxair (recherche PDF)", url: g("Haxxair thermopompe manuel installation pdf") }],
    codeSets: { mural: ["midea"] },
  },
  {
    id: "willis", name: "Willis", color: "#00695C", origin: "Canada (distribution)",
    types: ["mural"],
    links: [{ label: "Willis — catalogue français", url: "https://www.willisac.com/fr/products" }, { label: "Willis — catalogue anglais", url: "https://www.willisac.com/products" }, { label: "Willis — central R32, manuels FR/EN", url: "https://www.willisac.com/fr/central-heating-system/central-r32" }, { label: "Willis — central Ultra Heat, manuels FR/EN", url: "https://www.willisac.com/central-heating-system/central" }, { label: "Willis — garantie et accès professionnel", url: "https://www.willisac.com/warranty" }],
    codeSets: { mural: ["gree"] },
  },
  {
    id: "conforto", name: "Conforto", color: "#8D6E63", origin: "Québec (distribution)",
    types: ["mural"],
    links: [{ label: "Conforto — catalogue canadien 2024 (EN)", url: "https://confortohvac.com/wp-content/uploads/2025/02/CONFORTO_2024-Catalog_CanadaEN_17-02-2025_WEB-1.pdf" }],
    codeSets: { mural: ["midea"] },
  },
  {
    id: "generallux", name: "Generallux (Manuflow)", color: "#37474F", origin: "Québec — Manuflow",
    types: ["mural"],
    links: [
      { label: "Generallux — bibliothèque technique FR", url: "https://generallux.ca/support/" },
      { label: "Generallux — bibliothèque technique EN", url: "https://generallux.ca/en/support-en/" },
      { label: "Generallux — brochure série T 23 (2023)", url: "https://generallux.ca/wp-content/uploads/2023/06/generallux-serie-T-23-simple-zone-francais.pdf" },
    ],
    codeSets: { mural: ["midea"] },
  },
  {
    id: "novair", name: "Novair", color: "#0097A7", origin: "Canada (distribution)",
    types: ["mural", "central"],
    links: [
      { label: "Novair Canada — bibliothèque technique FR", url: "https://fr.novairplus.com/resources" },
      { label: "Novair Canada — fiches techniques et produits", url: "https://fr.novairplus.com/products" },
      { label: "Novair Québec — références murales et AHRI", url: "https://www.novairquebec.com/thermopompes-murales" },
      { label: "Novair Canada — assistance et contact", url: "https://fr.novairplus.com/contact" },
    ],
    codeSets: { mural: ["midea"] },
  },
  {
    id: "airtempo", name: "AirTempo", color: "#7CB342", origin: "Canada (distribution)",
    types: ["mural"],
    links: [{ label: "AirTempo — catalogue Hercule et autres séries", url: "https://www.refrigerationgagne.com/wp-content/uploads/AirTempo.pdf" }, { label: "Recherche externe non validée : Manuels AirTempo (recherche PDF)", url: g("AirTempo thermopompe manuel installation pdf") }],
    codeSets: { mural: ["midea"] },
  },
  {
    id: "concerto", name: "Concerto (TTI)", color: "#AD1457", origin: "Canada — TTI",
    types: ["mural"],
    links: [{ label: "TTI — portail officiel de documentation (Concerto : disponibilité à confirmer)", url: "https://tticlimatisation.com/" }, { label: "TTI — politique de pièces et renseignements (portée Concerto à confirmer)", url: "https://tticlimatisation.com/politique-pieces" }],
    codeSets: { mural: ["midea"] },
  },
  {
    id: "tcl", name: "TCL", color: "#E53935", origin: "Chine",
    types: ["mural"],
    links: [{ label: "Site officiel TCL", url: "https://www.tcl.com/ca" }, { label: "TCL US — manuels mini-split Home Depot (9–36 kBTU/h)", url: "https://us.tcl.com/pages/hvac-home-depot-mini-split" }],
    codeSets: { mural: ["midea"] },
  },
  {
    id: "windair", name: "Windair", color: "#039BE5", origin: "Canada (distribution)",
    types: ["mural"],
    links: [{ label: "Resideo D6 Pro — références Windair EWH9HA1A/I et EWH9HA1A/O, p. 183", url: "https://customer.resideo.com/resources/Techlit/TechLitDocuments/03-00000s/03-00452F.pdf#page=183" }, { label: "Recherche externe non validée : Manuels Windair (recherche PDF)", url: g("Windair thermopompe manuel installation pdf") }],
    codeSets: { mural: ["midea"] },
  },
];

// Types (mural / central) déduits du catalogue réel de modèles
for (const b of BRANDS) {
  for (const m of MODELS) {
    if (m.brandId === b.id && !b.types.includes(m.type)) b.types.push(m.type);
  }
  if (b.types.includes("central") && !b.codeSets.central) b.codeSets.central = ["furnace-generic", "copeland"];
  if (b.types.includes("mural") && !b.codeSets.mural) b.codeSets.mural = ["midea"];
}

export const brandById = (id?: string) => BRANDS.find((b) => b.id === id);

export const manualSearchUrl = (brand: string, model: string, kind: "owner" | "install" | "service") => {
  const k = kind === "owner" ? "owner's manual" : kind === "install" ? "installation manual" : "service manual";
  return g(`${brand} ${model} ${k} filetype:pdf`);
};
