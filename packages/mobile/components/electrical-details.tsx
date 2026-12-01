import { useState } from "react";
import { View } from "react-native";
import { Btn, Card, Field, Section, T } from "./ui";
import { useStore } from "../lib/store";
import { CURRENT_FIELDS, electricalUnit, parseElectrical, type CurrentKey } from "../data/electrical";
export function ElectricalDetails({id}: {id:string}) {
 const {docsFor,saveModelDocs}=useStore();
 const data=docsFor(id).electrical;
 const [editing,setEditing]=useState(false);
 const [raw,setRaw]=useState<Partial<Record<CurrentKey,string>>>({});
 const [source,setSource]=useState("");
 const [error,setError]=useState(false);
 return <Section title="Caractéristiques électriques"><Card style={{gap:12}}>
 <T v="small">MCA et MOCP ne sont pas des intensités de fonctionnement.</T>
 {editing ? <>
 {CURRENT_FIELDS.map(({key,label})=><Field key={key} label={label} suffix={electricalUnit(key)} keyboardType="decimal-pad" value={raw[key]??""} onChangeText={v=>setRaw(prev=>({...prev,[key]:v}))}/>)}
 <Field label="Source et conditions de mesure" value={source} onChangeText={setSource}/>
 <T v="small">Indiquez le modèle exact, la tension et les conditions du fabricant.</T>
 {error && <T>Valeurs positives requises, minimum inférieur ou égal au maximum, source obligatoire pour toute valeur.</T>}
 <Btn label="Enregistrer les caractéristiques" onPress={()=>{const value=parseElectrical(raw,source); if(!value){setError(true);return;} saveModelDocs(id,{electrical:value});setEditing(false);}}/>
 <Btn label="Annuler" onPress={()=>setEditing(false)}/>
 </> : <>
 {CURRENT_FIELDS.map(({key,label})=><View key={key} style={{gap:3}}><T v="small">{label}</T><T>{typeof data?.[key]==="number" && Number.isFinite(data[key]) ? `${data[key]} ${electricalUnit(key)}` : "Non documenté"}</T></View>)}
 {data?.source ? <><T v="label">Données personnelles non vérifiées</T><T>{data.source}</T></>:null}
 <Btn label="Modifier les caractéristiques" onPress={()=>{setRaw(Object.fromEntries(CURRENT_FIELDS.map(({key})=>[key,data?.[key]?.toString()??""])));setSource(data?.source??"");setError(false);setEditing(true);}}/>
 </>}
 </Card></Section>;
}
