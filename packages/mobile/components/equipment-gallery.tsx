import { useState } from 'react';
import { Image, View, Alert, Platform } from 'react-native';
import { Btn, Card, Field, T } from './ui';
import { useStore } from '../lib/store';
import { pickPhoto, openAttachment, openUrl } from '../lib/files';
import { PHOTO_ROLES, photoMetadata, imageSearch, type PhotoRole } from '../data/equipment-photos';
import type { Model } from '../data/types';
export function EquipmentGallery({m,brand}:{m:Model;brand:string}) {
 const {docsFor,saveModelDocs}=useStore();
 const photos=docsFor(m.id).equipmentPhotos??[];
 const [role,setRole]=useState<PhotoRole>('indoor');
 const [model,setModel]=useState(m.indoor??'');
 const [source,setSource]=useState('');
 const [busy,setBusy]=useState(false);
 const [error,setError]=useState('');
 const search=imageSearch(brand,model,role);
 async function add(camera:boolean) {
  const meta=photoMetadata(role,model,source);
  if(!meta){setError('Indiquez le modèle exact et la provenance.');return;}
  setBusy(true);setError('');
  try {const a=await pickPhoto(camera);if(a)saveModelDocs(m.id,{equipmentPhotos:[...photos,{...a,...meta}]});}
  catch {setError('Impossible de conserver la photo.');} finally {setBusy(false);}
 }
 return <Card style={{gap:12}}>
 <T v="h3">Galerie des appareils</T>
 <T v="small">Photos ajoutées localement, non vérifiées par JM Innovation Lab. Aucune photo officielle validée fournie actuellement.</T>
 {photos.map((p,i)=><View key={p.uri+i} style={{gap:6}}>
 <Image source={{uri:p.uri}} style={{width:'100%',height:200}} resizeMode="contain"/>
 <T>{PHOTO_ROLES.find(r=>r.key===p.role)?.label} · {p.model}</T><T v="small">Provenance déclarée : {p.source}</T>
 <Btn label="Ouvrir la photo" onPress={()=>openAttachment(p)} variant="ghost"/>
 <Btn label="Retirer" variant="ghost" onPress={()=>{if(busy)return; const remove=()=>saveModelDocs(m.id,{equipmentPhotos:photos.filter((_,j)=>j!==i)});if(Platform.OS==='web')remove();else Alert.alert('Retirer la photo ?',p.model,[{text:'Annuler'},{text:'Retirer',onPress:remove}]);}}/>
 </View>)}
 <View style={{flexDirection:'row',flexWrap:'wrap',gap:6}}>{PHOTO_ROLES.map(r=><Btn key={r.key} label={r.label} variant={role===r.key?'primary':'ghost'} onPress={()=>{setRole(r.key);setModel(r.key==='outdoor'?(m.outdoor??''):(m.indoor??''));}}/>)}</View>
 <Field label="Modèle exact" value={model} onChangeText={setModel}/>
 <Field label="Provenance (photo personnelle, fabricant, URL)" value={source} onChangeText={setSource}/>
 {search?<Btn label="Rechercher les photos du modèle" variant="ghost" onPress={()=>openUrl(search)}/>:null}
 {error?<T>{error}</T>:null}
 <Btn label={busy?'Importation…':'Importer une photo'} onPress={()=>{if(!busy)void add(false);}}/>
 {Platform.OS!=='web'?<Btn label="Prendre une photo" variant="ghost" onPress={()=>{if(!busy)void add(true);}}/>:null}
 </Card>;
}
