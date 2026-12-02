import { operatingAmpsFor, compressorFrequencyFor, manufacturerSpecFor, thermistorsFor, gsServiceUrl, boardConnectorsFor } from "../../data/manufacturer-specs";
import { EquipmentGallery } from "../../components/equipment-gallery";
import { ElectricalDetails } from "../../components/electrical-details";
import { useState } from "react";
import { Alert, Platform, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { Btn, Card, Empty, Hero, HeroIcon, Pill, RefBadge, Screen, Section, Segmented, T, Disclaimer } from "../../components/ui";
import { PartsTab, SystemImage, WiringTab } from "../../components/model-tabs";
import { NoteCard } from "../../components/hvac";
import { Attachments } from "../../components/attachments";
import { useColors } from "../../hooks/use-colors";
import { useStore } from "../../lib/store";
import { brandById, manualSearchUrl } from "../../data/brands";
import { modelById } from "../../data/models";
import { setsForBrand } from "../../data/errors";
import { refById } from "../../data/refrigerants";
import { brandName, fmtBtu, fmtTons, fmtYears } from "../../lib/search";
import { openUrl } from "../../lib/files";
import { Fonts } from "../../constants/theme";
import { tr, loc } from "../../lib/i18n";

export default function ModelScreen() {
  const c = useColors();
  const { id: raw } = useLocalSearchParams<{ id: string }>();
  const id = decodeURIComponent(raw ?? "");
  const { customModels, isFavModel, toggleFavoriteModel, notes, saveCustomModel, deleteCustomModel, docsFor, saveModelDocs } = useStore();
  const custom = customModels.find((m) => m.id === id);
  const m = custom ?? modelById(id);
  const [tab, setTab] = useState<"fiche" | "pieces" | "plans">("fiche");

  if (!m) {
    return (
      <Screen>
        <Hero back title="Modèle introuvable" />
        <Empty icon="help" title="Ce modèle n'existe plus" />
      </Screen>
    );
  }
  const b = brandById(m.brandId);
  const bName = brandName(m);
  const linked = notes.filter((n) => n.modelId === m.id || (n.modelLabel && m.indoor && n.modelLabel.toUpperCase().includes(m.indoor.replace(/\*/g, "").toUpperCase().slice(0, 8))));
  const archived = m.archivedCatalogReference;
  const ref = archived || !m.refrigerant ? undefined : refById(m.refrigerant);
  const official = manufacturerSpecFor(m);
  const chargeSource = official && "refrigerantPiping" in official && "chargeSource" in official.refrigerantPiping
    ? official.refrigerantPiping.chargeSource : undefined;
  const certificationOnly = official !== undefined && "sourceFormat" in official;
  const sets = b && !certificationOnly ? setsForBrand(b.id, m.type) : [];
  const nCodes = sets.reduce((n, s) => n + s.codes.length, 0);
  const thermistors = thermistorsFor(m);
  const boardConnectors = boardConnectorsFor(m);

  const specs: [string, string | undefined][] = [
    ["Série", m.series],
    [archived ? "Référence historique" : m.zones ? "Unité extérieure (multizone)" : "Unité intérieure", m.indoor],
    ["Unité extérieure", m.outdoor],
    ["Zones", m.zones],
    ["Têtes compatibles", m.heads],
    ["Capacité", archived ? undefined : `${m.btu.toLocaleString(loc())} BTU/h · ${fmtTons(m.btu)} · ${(m.btu / 3412).toLocaleString(loc(), { maximumFractionDigits: 1 })} kW`],
    ["Années", archived ? undefined : m.approx ? `≈ ${fmtYears(m)}` : fmtYears(m)],
    ["Type", m.kind],
    ["SEER", archived ? undefined : m.seer],
    ["HSPF", archived ? undefined : m.hspf],
    ["Chauffage jusqu'à", m.minHeat],
    ["Alimentation", archived ? undefined : m.voltage],
    ["N° de série", custom?.serial],
  ];

  const remove = () => {
    const doIt = () => { deleteCustomModel(m.id); router.back(); };
    if (Platform.OS === "web") return doIt();
    Alert.alert(tr("Supprimer ce modèle ?"), m.indoor, [{ text: tr("Annuler"), style: "cancel" }, { text: tr("Supprimer"), style: "destructive", onPress: doIt }]);
  };

  const manual = (kind: "owner" | "install" | "service", label: string, icon: keyof typeof Ionicons.glyphMap) => (
    <Card onPress={() => openUrl(manualSearchUrl(bName, (m.indoor || "").replace(/\*/g, ""), kind))} style={{ flexDirection: "row", alignItems: "center", gap: 12, padding: 14 }}>
      <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: c.destructive + "14", alignItems: "center", justifyContent: "center" }}>
        <Ionicons name={icon} size={20} color={c.destructive} />
      </View>
      <View style={{ flex: 1 }}>
        <T v="h3" style={{ fontSize: 15 }}>{label}</T>
        <T v="small">Recherche PDF · {m.indoor}</T>
      </View>
      <Ionicons name="open-outline" size={18} color={c.mutedForeground} />
    </Card>
  );

  return (
    <Screen>
      <Hero
        back
        title={m.indoor}
        subtitle={`${bName} · ${m.series}`}
        right={<HeroIcon name={isFavModel(m.id) ? "star" : "star-outline"} active={isFavModel(m.id)} onPress={() => toggleFavoriteModel(m.id)} />}
      >
        {!archived ? <View style={{ flexDirection: "row", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
          <View style={{ backgroundColor: "rgba(255,255,255,0.95)", borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4 }}>
            <T v="small" style={{ fontFamily: Fonts.bodyBold, color: "#0E1726" }}>{fmtBtu(m.btu)}</T>
          </View>
          <View style={{ backgroundColor: "rgba(255,255,255,0.95)", borderRadius: 999, padding: 2 }}>
            {m.refrigerant ? <RefBadge r={m.refrigerant} /> : <T>Réfrigérant non documenté / Refrigerant not documented</T>}
          </View>
          <View style={{ backgroundColor: "rgba(255,255,255,0.95)", borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4 }}>
            <T v="small" style={{ fontFamily: Fonts.bodyBold, color: "#0E1726" }}>{m.type === "mural" ? "Mural" : "Central"}</T>
          </View>
          {m.custom ? <Pill label="MODÈLE PERSO" color="#FFB300" /> : null}
        </View> : null}
      </Hero>

      <View style={{ paddingHorizontal: 16, marginTop: 14, gap: 12 }}>
        <SystemImage key={m.id} m={m} brand={bName} />
        <EquipmentGallery key={m.id} m={m} brand={bName} />
        <Segmented value={tab} onChange={setTab} options={[{ value: "fiche", label: "Fiche" }, { value: "pieces", label: "Pièces" }, { value: "plans", label: "Plans élec." }]} />
      </View>

      {tab === "pieces" ? <PartsTab m={m} brand={bName} /> : null}
      {tab === "plans" ? <WiringTab m={m} brand={bName} /> : null}

      {tab === "fiche" ? (<>
      <Section title="Fiche technique">
        <Card style={{ padding: 0, overflow: "hidden" }}>
          {specs.filter(([, v]) => !!v).map(([k, v], i) => (
            <View key={k} style={{ flexDirection: "row", justifyContent: "space-between", gap: 12, paddingHorizontal: 16, paddingVertical: 12, borderTopWidth: i ? 1 : 0, borderTopColor: c.border }}>
              <T v="small">{k}</T>
              <T style={{ fontFamily: Fonts.bodyBold, flexShrink: 1, textAlign: "right" }}>{v}</T>
            </View>
          ))}
        </Card>
        {archived ? <Card style={{ gap: 8 }}>
          <T>Ancienne référence de catalogue. Consultez les paires BOVA/BVA confirmées dans le catalogue Bosch.</T>
          <Btn label="Catalogue Bosch" onPress={() => router.push("/marque/bosch?type=central")} />
        </Card> : null}
        {m.approx ? (
          <T v="small" style={{ paddingHorizontal: 4 }}>Fiche issue du catalogue des distributeurs québécois : années et performances approximatives. Validez toujours avec la plaque signalétique et le manuel officiel.</T>
        ) : null}
        {custom?.remarks ? (
          <Card style={{ gap: 4 }}>
            <T v="label">Remarques</T>
            <T>{custom.remarks}</T>
          </Card>
        ) : null}
      </Section>

      {official ? <Section title={certificationOnly ? "Données certifiées / Certified data" : "Données constructeur / Manufacturer data"}>
        <Card style={{ gap: 8 }}>
          <T>{official.indoor} / {official.outdoor}</T>
          {certificationOnly ? <T v="small">Tuyauterie, charge et diagnostic non documentés / Piping, charge and diagnostics not documented</T> : null}
          <T>Alimentation / Supply: {m.voltage ?? "Non documenté / Not documented"}</T>
          <T v="small">Fréquence compresseur Inverter / Compressor frequency: {compressorFrequencyFor(official).label}</T>
          {"maxBreaker" in official ? <T>Disjoncteur maximal / Max. breaker: {official.maxBreaker} A</T> : null}
          <T>MCA (outdoor): {official.mcaOutdoor === undefined ? "N/D" : `${official.mcaOutdoor} A`} · {"protectionLabel" in official ? official.protectionLabel : "MOCP"}: {!("mocpOutdoor" in official) || official.mocpOutdoor === undefined ? "N/D" : `${official.mocpOutdoor} A`}</T>
          {"supplyRange" in official ? <T>Plage de tension / Supply range: {official.supplyRange.minV}–{official.supplyRange.maxV} V</T> : null}
          {"compressorRatings" in official ? <>
            <T>LRA compresseur / Compressor LRA: {official.compressorRatings.lra} A</T>
            <T>RLA compresseur / Compressor RLA: {official.compressorRatings.coolingRLA} A (climatisation / cooling) · {official.compressorRatings.heatingRLA} A (chauffage / heating)</T>
          </> : official.brandId === "lg" ? <T>RLA / LRA: Non documenté / Not documented</T> : null}
          {"fanOutdoorRatedOutputW" in official ? <T>Puissance nominale du moteur du ventilateur extérieur / Outdoor fan motor rated output: {official.fanOutdoorRatedOutputW} W</T> : null}
          {"ratedInputW" in official ? <T>Puissance absorbée nominale / Rated input: {official.ratedInputW.cooling} W (climatisation / cooling) · {official.ratedInputW.heating} W (chauffage / heating)</T> : null}
          {"mcaIndoor" in official && official.mcaIndoor !== undefined ? <T>MCA (indoor): {official.mcaIndoor} A{"indoorElectricalPage" in official ? ` · p. ${official.indoorElectricalPage}` : ""}</T> : null}
          {"compressorLRA" in official ? <T>LRA compresseur / Compressor LRA: {official.compressorLRA} A</T> : null}
          {"capacityRangeBtuh" in official ? <>
            <T>Climatisation / Cooling: {official.capacityRangeBtuh.cooling[1]} BTU/h · min–max {official.capacityRangeBtuh.cooling[0]}–{official.capacityRangeBtuh.cooling[2]}</T>
            <T>Chauffage / Heating: {official.capacityRangeBtuh.heating[1]} BTU/h · min–max {official.capacityRangeBtuh.heating[0]}–{official.capacityRangeBtuh.heating[2]}</T>
          </> : null}
          {"matchedCapacityBtuh" in official ? <T>Climatisation / Cooling: {official.matchedCapacityBtuh.cooling} BTU/h · Chauffage / Heating: {official.matchedCapacityBtuh.heating} BTU/h</T> : null}
          {"seasonalEfficiency" in official ? <T>SEER2: {official.seasonalEfficiency.seer2} · HSPF2: {official.seasonalEfficiency.hspf2} · EER2: {official.seasonalEfficiency.eer2 ?? "N/D"}</T> : null}
          {"legacyEfficiency" in official ? <T>SEER: {official.legacyEfficiency.seer} · EER: {"eer" in official.legacyEfficiency ? official.legacyEfficiency.eer : "N/D"} · HSPF: {official.legacyEfficiency.hspf}</T> : null}
          {"chargeSpecification" in official ? <T>Charge publiée / Listed charge: {official.chargeSpecification.oz} oz · p. {official.chargeSpecification.page}</T> : null}
          {"lgOperating" in official ? <>
            <T>Climatisation / Cooling: {official.lgOperating.outdoorCoolingDbF.join(" à / to ")} °F DB</T>
            <T>Chauffage / Heating: {official.lgOperating.outdoorHeatingWbF.join(" à / to ")} °F WB</T>
            <T>Chauffage max. / Max. heating (BTU/h, 70 °F DB intérieur / indoor)</T>
            <T>{official.lgOperating.maxHeatingBtuhAtOutdoorWbF.map((capacity, i) => `${capacity} @ ${[17, 5, -4][i]} °F WB`).join(" · ")}</T>
            <T v="small">Air extérieur / Outdoor air · p. {official.lgOperating.page}</T>
          </> : null}
          {"lgCurrentSourceNote" in official ? <>
            <T v="small">{official.lgCurrentSourceNote.text}</T>
            {"lgSubmittal" in official && official.lgCurrentSourceNote.url !== official.lgSubmittal.url ? <Btn label="Fiche LG Canada / LG Canada submittal" onPress={() => openUrl(official.lgCurrentSourceNote.url)} /> : null}
          </> : null}
          {"lgSubmittal" in official ? <>
            <T v="small">{official.lgSubmittal.revision}</T>
            <Btn label="Fiche technique LG / LG submittal" onPress={() => openUrl(official.lgSubmittal.url)} />
          </> : null}
          {"lgPerformance" in official ? <>
            <T>Climatisation / Cooling: {official.lgPerformance.coolingRated} BTU/h · min–max {official.lgPerformance.coolingMin}–{official.lgPerformance.coolingMax} BTU/h</T>
            <T>Chauffage / Heating: {official.lgPerformance.heatingRated} BTU/h · min–max {official.lgPerformance.heatingMin}–{official.lgPerformance.heatingMax} BTU/h</T>
            <T>SEER2: {official.lgPerformance.seer2} · EER2: {official.lgPerformance.eer2} · HSPF2{"marketConfirmationUrl" in official && official.outdoor === "LSU180HSV5" ? " (VI)" : ""}: {official.lgPerformance.hspf2}</T>
            {official.lgPerformance.cop !== undefined ? <T>COP: {official.lgPerformance.cop}</T> : null}
            <T v="small">Capacités et tuyauterie / Capacities and piping · p. {official.lgPerformance.page}{official.outdoor === "LSU180HSV5" ? " · Rendement / Efficiency: LG Canada" : ""}</T>
          </> : null}
          {"refrigerantPiping" in official ? <>
            <T>Liquide / Liquid: {official.refrigerantPiping.liquidIn} in · Aspiration / Suction: {official.refrigerantPiping.suctionIn} in</T>
            <T>Longueur max. / Max. length: {official.refrigerantPiping.maxLengthFt} ft · Dénivelé max. / Max. lift: {official.refrigerantPiping.maxLiftFt === undefined ? "N/D" : `${official.refrigerantPiping.maxLiftFt} ft`}</T>
            {"equivalentLength" in official.refrigerantPiping ? <T v="small">Longueurs de tuyauterie équivalentes / Equivalent pipe lengths</T> : null}
            {"minLengthFt" in official.refrigerantPiping ? <T>Longueur minimale / Minimum length: {official.refrigerantPiping.minLengthFt} ft</T> : null}
            {"prechargeLengthFt" in official.refrigerantPiping ? <T>Longueur préchargée / Precharged length: {official.refrigerantPiping.prechargeLengthFt} ft · Charge additionnelle / Additional charge: {official.refrigerantPiping.additionalChargeOzPerFt === undefined ? "N/D" : `${official.refrigerantPiping.additionalChargeOzPerFt} oz/ft`}</T> : null}
            <T>Charge publiée / Listed charge: {"lgSubmittal" in official ? `${official.lgSubmittal.chargeLb} lb · p. ${official.lgSubmittal.page}` : official.refrigerantPiping.factoryChargeOz === undefined ? "Non documenté / Not documented" : `${official.refrigerantPiping.factoryChargeOz} oz`}</T>
            {chargeSource ? <Btn label={`${chargeSource.document} · p. ${chargeSource.page}`} onPress={() => openUrl(`${gsServiceUrl}#page=${chargeSource.page}`)} /> : null}
          </> : null}
          {"outdoorAmbientDbF" in official ? <>
            <T>Air extérieur, bulbe sec / Outdoor air, dry bulb (°F)</T>
            <T>Climatisation / Cooling: {official.outdoorAmbientDbF.coolingMin} à/to {official.outdoorAmbientDbF.coolingMax} · Chauffage / Heating: {official.outdoorAmbientDbF.heatingMin} à/to {official.outdoorAmbientDbF.heatingMax}</T>
          </> : null}
          {"publishedCapacityLimits" in official ? <>
            <T>Climatisation / Cooling: {official.publishedCapacityLimits.cooling.join("–")} BTU/h</T>
            <T>Chauffage / Heating: {official.publishedCapacityLimits.heating.join("–")} BTU/h</T>
          </> : null}
          {"ratedCapacityBtuh" in official ? <>
            <T>Climatisation / Cooling: {official.ratedCapacityBtuh.cooling} BTU/h</T>
            <T>Chauffage / Heating: {official.ratedCapacityBtuh.heating} BTU/h</T>
          </> : null}
          {"ratedPerformance" in official ? <>
            <T>Climatisation / Cooling (95 °F): {official.ratedPerformance.cooling95F} BTU/h{official.ratedPerformance.coolingMin !== undefined && official.ratedPerformance.coolingMax !== undefined ? ` · min–max ${official.ratedPerformance.coolingMin}–${official.ratedPerformance.coolingMax} BTU/h` : null}</T>
            <T>Chauffage / Heating (47 °F): {official.ratedPerformance.heating47F} BTU/h{official.ratedPerformance.heatingMin !== undefined && official.ratedPerformance.heatingMax !== undefined ? ` · min–max ${official.ratedPerformance.heatingMin}–${official.ratedPerformance.heatingMax} BTU/h` : null}</T>
            {official.ratedPerformance.heating17F !== undefined && official.ratedPerformance.heating5F !== undefined ?
              <T>Chauffage / Heating: {official.ratedPerformance.heating17F} BTU/h @ 17 °F · {official.ratedPerformance.heating5F} BTU/h @ 5 °F</T> : null}
            <T>SEER2: {official.ratedPerformance.seer2} · EER2: {official.ratedPerformance.eer2} · HSPF2: {official.ratedPerformance.hspf2}</T>
            {official.ratedPerformance.cop5F !== undefined ? <T>COP @ 5 °F: {official.ratedPerformance.cop5F}</T> : null}
            {"cop47F" in official.ratedPerformance ? <T>COP @ 47 °F: {official.ratedPerformance.cop47F}</T> : null}
          </> : null}
          {"ahriPerformance" in official ? <>
            <T>Climatisation / Cooling: {official.ahriPerformance.coolingBtuh} BTU/h · Chauffage (Hi) / Heating (Hi): {official.ahriPerformance.heatingHighBtuh} BTU/h</T>
            {"seer2" in official.ahriPerformance ?
              <T>SEER2: {official.ahriPerformance.seer2} · EER2: {official.ahriPerformance.eer2} · HSPF2: {official.ahriPerformance.hspf2} · p. {official.ahriPerformance.page}</T> :
              <T>SEER: {official.ahriPerformance.seer} · EER: {official.ahriPerformance.eer} · HSPF: {official.ahriPerformance.hspf} · p. {official.ahriPerformance.page}</T>}
          </> : null}
          {"compressorModel" in official ? <T>Modèle du compresseur / Compressor model: {official.compressorModel}</T> : null}
          {"compressorRLA" in official ? <T>RLA compresseur / Compressor RLA: {official.compressorRLA} A</T> : null}
          <T>FLA (indoor fan): {!("fanIndoorFLA" in official) || official.fanIndoorFLA === undefined ? "N/D" : `${official.fanIndoorFLA} A`} · FLA (outdoor fan): {!("fanOutdoorFLA" in official) || official.fanOutdoorFLA === undefined ? "N/D" : `${official.fanOutdoorFLA} A`}</T>
          {"cassettePerformance" in official ? <>
            <T>Climatisation / Cooling: {official.cassettePerformance.coolingBtuh} BTU/h</T>
            <T>Chauffage / Heating: {official.cassettePerformance.heatingBtuh} BTU/h</T>
            <T>SEER: {official.cassettePerformance.seer} · EER: {official.cassettePerformance.eer} · HSPF: {official.cassettePerformance.hspf}</T>
            <T>COP: {"cop" in official.cassettePerformance ? official.cassettePerformance.cop : "N/D"}</T>
          </> : null}
          {"thermalCapacity" in official ? <>
            <T>Capacité climatisation / Cooling: {official.thermalCapacity.coolingMin}–{official.thermalCapacity.coolingMax} BTU/h</T>
            <T>Capacité chauffage / Heating: {official.thermalCapacity.heatingMin}–{official.thermalCapacity.heatingMax} BTU/h</T>
            <T>SEER2: {official.thermalCapacity.seer2} · HSPF2 (IV): {official.thermalCapacity.hspf2RegionIV}</T>
          </> : null}
          {"performance" in official && official.performance ? <>
            <T>Climatisation / Cooling ({official.performance.cooling.outdoorC} °C): {official.performance.cooling.minW}–{official.performance.cooling.maxW} W · nominal / rated {official.performance.cooling.ratedW} W</T>
            <T>Chauffage / Heating ({official.performance.heating.outdoorC} °C): {official.performance.heating.minW}–{official.performance.heating.maxW} W · nominal / rated {official.performance.heating.ratedW} W</T>
            <T v="small">Conditions d’essai / Test conditions: PDF p. {official.performance.page}</T>
          </> : null}
          {"maxFuse" in official ? <T>Fusible maximal / Maximum fuse: {official.maxFuse} A</T> : null}
          {"ratedCurrent208V" in official ? <T>Courant nominal à 208 V / Rated current at 208 V: {official.ratedCurrent208V.cooling} A (clim. / cooling) · {official.ratedCurrent208V.heating} A (ch. / heating)</T> : null}
          <T>Courant climatisation / Cooling{"ratedCurrent208V" in official ? " (230 V)" : ""}: min {operatingAmpsFor(official).coolingMin} · nominal / rated {operatingAmpsFor(official).coolingRated} · max {operatingAmpsFor(official).coolingMax}</T>
          <T>Courant chauffage / Heating{"ratedCurrent208V" in official ? " (230 V)" : ""}: min {operatingAmpsFor(official).heatingMin} · nominal / rated {operatingAmpsFor(official).heatingRated} · max {operatingAmpsFor(official).heatingMax}</T>
          <T>Courant démarrage / Starting: {operatingAmpsFor(official).starting}</T>
          <T v="small">N/D : non documenté / not documented</T>
          <T v="small">{official.market} · {official.revision}  {official.page !== undefined ? `· p. ${official.page}` : "sourceFormat" in official ? "" : "· Page non renseignée / Page not recorded"}</T>
          <Btn label={"sourceFormat" in official ? "Fiche ENERGY STAR / ENERGY STAR record" : "PDF constructeur / Manufacturer PDF"} onPress={() => openUrl(official.url)} />
          {"performanceSource" in official ? <Btn label={`Catalogue Gree / Gree catalog · p. ${official.performanceSource.page}`} onPress={() => openUrl(official.performanceSource.url)} /> : null}
          {"serviceSpecification" in official ? <>
            <T v="small">Tuyauterie et compresseur / Piping and compressor · {official.serviceSpecification.revision} · p. {official.serviceSpecification.page} · tableau / table {official.serviceSpecification.table}</T>
            <Btn label="Manuel de service / Service manual" onPress={() => openUrl(official.serviceSpecification.url)} />
          </> : null}
          {"marketConfirmationUrl" in official ? <Btn label="Fiche LG Canada / LG Canada product page" onPress={() => openUrl(official.marketConfirmationUrl)} /> : null}
          {"compressorWinding" in official && official.compressorWinding ? <>
            <T>Enroulements compresseur / Compressor windings</T>
            <T>U-V / U-W / V-W : {official.compressorWinding.minOhm.toFixed(2)}–{official.compressorWinding.maxOhm.toFixed(2)} Ω</T>
            <T v="small">{official.compressorWinding.minC} à/to {official.compressorWinding.maxC} °C · OBH875B · section 10-4. Hors tension, vérifier l’absence de tension et déconnecter le compresseur / Isolate power, verify absence of voltage and disconnect compressor.</T>
            <Btn label="OBH875B · p. 66" onPress={() => openUrl(`${gsServiceUrl}#page=66`)} />
          </> : null}
          {thermistors && "componentResistance" in official && official.componentResistance ? <>
            <T>Résistances des composants / Component resistance</T>
            <T>LEV : {official.componentResistance.lev.minOhm}–{official.componentResistance.lev.maxOhm} Ω · {official.componentResistance.lev.pairs.join(' / ')}</T>
            <T>Chauffage dégivrage / Defrost heater : {official.componentResistance.defrostHeater.minOhm}–{official.componentResistance.defrostHeater.maxOhm} Ω</T>
            <T v="small">OBH875B · p. {official.componentResistance.page} · {official.componentResistance.minC} à/to {official.componentResistance.maxC} °C. Isoler l’alimentation, vérifier l’absence de tension et débrancher le composant avant mesure / Isolate power, verify absence of voltage and disconnect component before measuring.</T>
            <T>Thermistances extérieures / Outdoor thermistors</T>
            {thermistors.map(t => <T key={t.id}>{t.id} · {t.label} · {t.connector} ({t.pins})</T>)}
            <T v="small">OBH875B · p. 70 · Résistances : section 10-6.1. Couper l’alimentation avant intervention / Disconnect power before service.</T>
            <T>Connecteurs carte inverter / Inverter board connectors</T>
            {boardConnectors?.map(c => <T key={c.id}>{c.id} · {c.label}</T>)}
            <T v="small">OBH875B · p. 82 · Identification uniquement / Identification only.</T>
            <Btn label="Manuel de service / Service manual" onPress={() => openUrl(gsServiceUrl)} />
          </> : null}
        </Card>
      </Section> : null}
      <ElectricalDetails key={m.id} id={m.id} />
      <Section title="Réfrigérant">
        {ref ? (
          <Card onPress={() => router.push("/outils/pt")} style={{ flexDirection: "row", alignItems: "center", gap: 12, borderLeftWidth: 5, borderLeftColor: ref.color }}>
            <View style={{ flex: 1, gap: 2 }}>
              <T v="h3">{ref.name}</T>
              <T v="small">{ref.safety} · huile {ref.oil} · PRP {ref.gwp}</T>
            </View>
            <View style={{ alignItems: "flex-end" }}>
              <T v="small" color={c.primary} style={{ fontFamily: Fonts.bodyBold }}>Tableau P/T</T>
              <Ionicons name="chevron-forward" size={18} color={c.primary} />
            </View>
          </Card>
        ) : <T v="small">Réfrigérant non référencé : vérifiez la plaque signalétique et la documentation du fabricant.</T>}
      </Section>

      <Section title="Codes d'erreur">
        <Card onPress={b && nCodes ? () => router.push(`/marque/${b.id}?type=${m.type}&tab=codes`) : undefined} style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
          <Ionicons name="warning" size={24} color={c.destructive} />
          <View style={{ flex: 1 }}>
            <T v="h3">{nCodes ? `${nCodes} codes ${bName}` : "Aucun jeu de codes associé"}</T>
            <T v="small" numberOfLines={2}>{sets.map((s) => s.name).join(" · ") || "Consultez le manuel de service."}</T>
          </View>
          {nCodes ? <Ionicons name="chevron-forward" size={18} color={c.mutedForeground} /> : null}
        </Card>
      </Section>

      {custom ? (
        <Section title="Mes manuels (PDF)">
          <Attachments items={custom.manuals} onChange={(manuals) => saveCustomModel({ id: custom.id, manuals })} pdfLabel="Ajouter un PDF" />
        </Section>
      ) : null}

      {!custom ? (
        <Section title="Mes manuels (PDF)">
          <T v="small">{tr("Importez les documents du modèle exact pour les consulter hors ligne sur Android.")}</T>
          <Attachments items={docsFor(m.id).manuals ?? []} onChange={(manuals) => saveModelDocs(m.id, { manuals })} pdfLabel="Ajouter un PDF" />
        </Section>
      ) : null}

      <Section title="Manuels en ligne">
        {manual("owner", "Manuel d'utilisation", "person-outline")}
        {manual("install", "Manuel d'installation", "construct-outline")}
        {manual("service", "Manuel de service / dépannage", "medkit-outline")}
        {b?.links.map((link) => <Btn key={link.url} label={link.label} icon="globe-outline" variant="ghost" onPress={() => openUrl(link.url)} />)}
      </Section>

      <Section title={`Mes notes (${linked.length})`} action={<Btn label="Ajouter" icon="add" variant="ghost" style={{ height: 36, paddingHorizontal: 12 }} onPress={() => router.push(`/note/new?modelId=${encodeURIComponent(m.id)}`)} />}>
        {linked.map((n) => <NoteCard key={n.id} n={n} />)}
        {!linked.length ? <T v="small">Ajoutez une note ou joignez votre propre manuel PDF pour ce modèle.</T> : null}
      </Section>

      </>) : null}

      {custom ? (
        <View style={{ padding: 16, gap: 10 }}>
          <Btn label="Modifier le modèle" icon="create-outline" onPress={() => router.push(`/modele-perso/${encodeURIComponent(custom.id)}`)} />
          <Btn label="Supprimer" icon="trash-outline" variant="danger" onPress={remove} />
        </View>
      ) : !archived ? (
        <View style={{ paddingHorizontal: 16, marginTop: 16 }}>
          <Btn label="Dupliquer en modèle perso" icon="copy-outline" variant="ghost" onPress={() => router.push(`/modele-perso/new?from=${encodeURIComponent(m.id)}`)} />
        </View>
      ) : null}
      <Disclaimer text="Données indicatives (séries courantes). Les suffixes de modèle, cotes SEER et tensions varient : vérifiez la plaque signalétique et le manuel du modèle exact." />
    </Screen>
  );
}
