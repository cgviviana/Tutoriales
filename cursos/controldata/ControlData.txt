// ControlData - OfiCentro. Copia en un archivo .gs NUEVO del Apps Script vinculado a tu hoja.
// Datos simulados. No requiere API, tarjeta ni complementos de pago.
const CD = {tz:'America/Bogota', sedes:['Centro','Norte','Sur'], campos:['ID','Fecha','Sucursal','SKU','Unidades','Precio','Costo','Gasto','Estado']};

// Ejecuta una vez manualmente desde Extensiones > Apps Script.
function prepararControlData() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) throw new Error('Abre Apps Script desde tu archivo ControlData.');
  PropertiesService.getScriptProperties().setProperty('CD_LIBRO', ss.getId());
  ss.setSpreadsheetTimeZone(CD.tz);
  let cfg = ss.getSheetByName('Config');
  if (!cfg) {
    cfg = ss.insertSheet('Config');
    cfg.getRange('A1:B4').setValues([['Parámetro','Valor'],['Correo propio',''],['Lunes de prueba','2026-11-30'],['Autorizar envío (SI/NO)','NO']]);
    cfg.getRange('B3').setNumberFormat('@').setValue('2026-11-30');
  }
  Logger.log('Config preparada. Completa tu correo en B2. B3 vacío = última semana completa.');
}
function libroCD_() {
  const id = PropertiesService.getScriptProperties().getProperty('CD_LIBRO');
  if (!id) throw new Error('Ejecuta prepararControlData primero.');
  return SpreadsheetApp.openById(id);
}
function leerCD_(ss,nombre) {
  const sh=ss.getSheetByName(nombre);
  if(!sh) throw new Error('Falta hoja '+nombre);
  return sh.getDataRange().getValues();
}
function escribirCD_(ss,nombre,filas) {
  // Solo modifica hojas de SALIDA de ControlData, nunca Bruta, Limpia o Captura.
  const sh=ss.getSheetByName(nombre)||ss.insertSheet(nombre);
  sh.clearContents();
  sh.getRange(1,1,filas.length,filas[0].length).setValues(filas);
  sh.setFrozenRows(1);
  sh.getRange(1,1,1,filas[0].length).setFontWeight('bold').setBackground('#dcebe3');
  return sh;
}
function isoCD_(v) {
  if(v instanceof Date && !isNaN(v.getTime())) return Utilities.formatDate(v,CD.tz,'yyyy-MM-dd');
  const s=String(v).trim();
  if(!/^\d{4}-\d{2}-\d{2}$/.test(s)) return '';
  const d=new Date(s+'T12:00:00-05:00');
  return !isNaN(d.getTime())&&Utilities.formatDate(d,CD.tz,'yyyy-MM-dd')===s?s:'';
}
function fechaCD_(s){return new Date(s+'T12:00:00-05:00');}
function sumarDiasCD_(s,n){const d=fechaCD_(s);d.setTime(d.getTime()+n*86400000);return Utilities.formatDate(d,CD.tz,'yyyy-MM-dd');}
function semanaCD_(cfg){
  if(String(cfg).trim()!==''){const s=isoCD_(cfg);if(!s||fechaCD_(s).getUTCDay()!==1)throw new Error('B3 debe ser lunes, formato yyyy-mm-dd, o vacío.');return s;}
  const hoy=Utilities.formatDate(new Date(),CD.tz,'yyyy-MM-dd');
  const dia=fechaCD_(hoy).getUTCDay();
  return sumarDiasCD_(hoy,-((dia+6)%7)-7);
}
function normalizarCD_(r,productos){
  const id=String(r[0]).trim().toUpperCase(), fecha=isoCD_(r[1]);
  const sede=CD.sedes.find(x=>x.toLowerCase()===String(r[2]).trim().toLowerCase());
  const sku=String(r[3]).trim().toUpperCase(), estado=['Pagado','Pendiente','Anulado'].find(x=>x.toLowerCase()===String(r[8]).trim().toLowerCase());
  const a=r.slice(4,8);
  if(!/^[A-Z0-9_-]+$/.test(id)||!fecha||!sede||!productos.has(sku)||!estado||a.length!==4||a.some(x=>x===''||x===null||typeof x==='boolean'||!/^\d+$/.test(String(x).trim())))return null;
  const nums=a.map(Number);if(nums.some(x=>!Number.isSafeInteger(x)||x<0)||nums[0]<=0)return null;
  return [id,fecha,sede,sku,...nums,estado];
}
function generarInforme() {
  const ss=libroCD_(), cfg=leerCD_(ss,'Config'), inicio=semanaCD_(cfg[2][1]), fin=sumarDiasCD_(inicio,7);
  const productos=new Map(leerCD_(ss,'Productos').slice(1).map(r=>[String(r[0]).trim().toUpperCase(),[String(r[1]),Number(r[2])]]));
  const metas=new Map(leerCD_(ss,'Metas').slice(1).map(r=>[String(r[0]).trim(),Number(r[1])]));
  if(CD.sedes.some(s=>!Number.isFinite(metas.get(s))||metas.get(s)<=0))throw new Error('Metas positivas requeridas para las tres sedes.');
  const registros=new Map(), conflictos=new Set(), errores=[['Origen','Fila','Motivo']];
  function cargar(nombre,offset){
    if(!ss.getSheetByName(nombre)){if(nombre==='Captura')return;throw new Error('Falta '+nombre);}
    const tabla=leerCD_(ss,nombre);
    if(CD.campos.some((c,i)=>String(tabla[0][i+offset]).trim()!==c))throw new Error('Encabezados incorrectos en '+nombre);
    tabla.slice(1).forEach((fila,i)=>{
      const r=fila.slice(offset,offset+9);
      if(r.every(x=>x===''))return;
      const n=normalizarCD_(r,productos);
      if(!n){errores.push([nombre,i+2,'Registro inválido']);return;}
      if(conflictos.has(n[0])){errores.push([nombre,i+2,'ID conflictivo']);return;}
      if(registros.has(n[0])){
        const anterior=registros.get(n[0]);
        if(JSON.stringify(anterior.datos)===JSON.stringify(n)){errores.push([nombre,i+2,'Duplicado exacto']);return;}
        errores.push([anterior.origen,anterior.fila,'ID conflictivo'],[nombre,i+2,'ID conflictivo']);
        registros.delete(n[0]);conflictos.add(n[0]);return;
      }
      registros.set(n[0],{datos:n,origen:nombre,fila:i+2});
    });
  }
  cargar('Limpia',0);cargar('Captura',1); // Captura: Marca temporal + 9 campos.
  const totales=Object.fromEntries(CD.sedes.map(s=>[s,{ventas:0,recaudo:0,utilidad:0,n:0}]));
  const salida=[[...CD.campos,'Venta','CostoTotal','Utilidad','Margen','Producto','CostoCatalogo','Alerta','AlertaCosto']];
  registros.forEach(({datos:r})=>{
    const [id,fecha,sede,sku,u,p,c,g,estado]=r, anulado=estado==='Anulado';
    const v=anulado?0:u*p, ct=anulado?0:u*c, util=anulado?0:v-ct-g;
    const prod=productos.get(sku);
    salida.push([id,fechaCD_(fecha),sede,sku,u,p,c,g,estado,v,ct,util,v?util/v:0,prod[0],prod[1],estado==='Pendiente'||util<0?'Revisar':'OK',!anulado&&c!==prod[1]?'Revisar costo':'OK']);
    if(fecha>=inicio&&fecha<fin&&!anulado){const t=totales[sede];t.ventas+=v;t.recaudo+=estado==='Pagado'?v:0;t.utilidad+=util;t.n++;}
  });
  const consol=escribirCD_(ss,'Consolidado',salida);
  if(salida.length>1){consol.getRange(2,2,salida.length-1,1).setNumberFormat('yyyy-mm-dd');consol.getRange(2,13,salida.length-1,1).setNumberFormat('0.0%');}
  escribirCD_(ss,'ValidacionScript',errores);
  const filas=[['Sucursal','Ventas','Recaudo','Utilidad','Margen','Meta','Cumplimiento','Alerta','Transacciones']];
  CD.sedes.forEach(s=>{const t=totales[s],m=metas.get(s);filas.push([s,t.ventas,t.recaudo,t.utilidad,t.ventas?t.utilidad/t.ventas:0,m,t.ventas/m,t.ventas<m?'Meta incumplida':'Meta cumplida',t.n]);});
  const inf=escribirCD_(ss,'Informe',filas);
  inf.getRange('E2:E4').setNumberFormat('0.0%');inf.getRange('G2:G4').setNumberFormat('0.0%');inf.getRange('A7:B9').setValues([['Semana desde',inicio],['Hasta (incluido)',sumarDiasCD_(fin,-1)],['Exclusiones en consolidación',errores.length-1]]);
  const cuerpo='OfiCentro | Semana '+inicio+' a '+sumarDiasCD_(fin,-1)+'\n\n'+filas.slice(1).map(r=>r[0]+': ventas $'+r[1].toLocaleString('es-CO')+' COP; utilidad $'+r[3].toLocaleString('es-CO')+'; meta '+(r[6]*100).toFixed(1)+'%; '+r[7]).join('\n')+'\n\nInforme privado (requiere acceso): '+ss.getUrl();
  Logger.log(cuerpo);
  return {inicio,cuerpo,filas,ss};
}
// Ejecutar manualmente primero con el envío desactivado: generarInforme.
// El envío solo se activa cuando escribas SI en Config!B4 y tu propio correo en B2.
function enviarInforme(){
  const lock=LockService.getScriptLock();lock.waitLock(30000);
  try{
    const ss=libroCD_(),cfg=leerCD_(ss,'Config'),correo=String(cfg[1][1]).trim();
    if(String(cfg[3][1]).trim().toUpperCase()!=='SI')throw new Error('Envío desactivado. Revisa Config B4.');
    if(!/^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/.test(correo))throw new Error('Escribe un solo correo propio en B2.');
    const informe=generarInforme(),props=PropertiesService.getScriptProperties(),clave='CD_ENVIADO_'+informe.inicio;
    if(props.getProperty(clave)){Logger.log('Semana ya enviada. No se repite.');return;}
    if(MailApp.getRemainingDailyQuota()<1)throw new Error('Cuota de correo agotada.');
    MailApp.sendEmail(correo,'ControlData | Informe '+informe.inicio,informe.cuerpo);
    props.setProperty(clave,new Date().toISOString());Logger.log('Enviado a '+correo);
  }finally{lock.releaseLock();}
}
