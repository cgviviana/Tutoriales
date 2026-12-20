/* Rigor metodológico: ampliaciones de los temas existentes. */
(function () {
  'use strict';
  const links = {
    cdc:'https://www.cdc.gov/field-epi-manual/php/chapters/describing-epi-data.html',
    strobe:'https://www.strobe-statement.org/checklists/',
    poisson:'https://stat.ethz.ch/R-manual/R-devel/library/stats/html/poisson.test.html',
    mean:'https://pubmed.ncbi.nlm.nih.gov/15333621/',
    causal:'https://miguelhernan.org/whatifbook'
  };
  const ref=(url,label)=>'<p><small>Consulta: <a href="'+url+'" target="_blank" rel="noopener noreferrer">'+label+'</a>.</small></p>';
  window.InvestigRigor = {
    addContent: ({addS,addQ,tb,eg}) => {
      const slide=(h,b)=>({h,b});
      const question=(sh,q,correct,wrong,pista,por)=>({q,ops:[[correct,''],...wrong],ok:0,pista,sh,por});
      const add=(t,after,slides,questions=[])=>{addS(t,after,slides);if(questions.length)addQ(t,questions)};
      add('Del tema al problema','Delimitar el tema',[
        slide('Delimitación temporal y comparaciones válidas',
          '<p>Además de a quiénes y dónde, define <b>qué fecha representa cada registro</b>, el inicio y el cierre de cada período y la duración real de observación. Distingue fecha de ocurrencia, registro y validación. Dos ventanas con el mismo nombre no necesariamente tienen igual duración.</p>'+
          tb(['Si quieres comparar…','Alinea…'],[['Evolución anual','El mismo período calendario, para considerar estacionalidad.'],['Efecto de una intervención','Tiempo cero, seguimiento y criterios de elegibilidad comparables.'],['Operación de dos equipos','Tiempo efectivo de funcionamiento o exposición.']])+
          eg('Proyecto de atención al usuario','<p>Si una organización implementó un canal el 15 de marzo, comparar marzo completo con abril no mide dos meses de funcionamiento del canal. Define qué días estuvieron expuestos, la fecha de corte y el objetivo de comparación.</p>')+
          ref(links.strobe,'STROBE: comunicación de estudios observacionales'))
      ],[question('Delimitación temporal y comparaciones válidas','Una intervención empieza el día 15. ¿Qué hay que precisar antes de comparar sus resultados con otro mes?','Inicio, fin, duración y evento temporal de cada período',[['Solo el nombre del mes','Los períodos pueden tener distinta duración.'],['Solo el total de eventos','No permite evaluar exposición comparable.'],['El mes con más eventos','Seleccionar después de ver los datos introduce sesgos.']],'Revisa cuándo comienza realmente la exposición.','La comparación depende de la ventana observada y del tiempo de exposición.')]);
      add('Variables e hipótesis','Operacionalizar una variable',[
        slide('Indicadores: definición operacional y comparabilidad',
          '<p>Una variable es una característica que se observa. Un indicador resume esa característica con una regla de cálculo. Antes de comparar indicadores establece <b>evento, unidad de análisis, población elegible, criterios de inclusión y exclusión, unidad de medida y período</b>.</p>'+
          tb(['Elemento','Ejemplo: calidad del servicio'],[['Evento','Solicitud resuelta dentro de 24 horas.'],['Numerador','Solicitudes elegibles resueltas dentro del plazo.'],['Denominador','Total de solicitudes elegibles del período.'],['Unidad','Porcentaje; 0–100 %.'],['Corte y fuente','Base de solicitudes al cierre mensual; excluir duplicados.']])+
          eg('No confundir conceptos','<p>El porcentaje de estudiantes que aprueban una asignatura y el porcentaje que se gradúa de un programa describen resultados distintos. Aunque ambos son porcentajes educativos, no permiten la misma conclusión.</p>')+
          ref(links.strobe,'STROBE: definición de variables y medición'))
      ],[question('Indicadores: definición operacional y comparabilidad','Dos sedes reportan «éxito». Una mide aprobación y la otra graduación. ¿Se pueden comparar directamente?','No, antes deben armonizar la definición del indicador',[['Sí, ambos usan porcentajes','La unidad no garantiza que midan el mismo evento.'],['Sí, si tienen igual número de estudiantes','El tamaño no resuelve una diferencia conceptual.'],['Sí, si corresponden al mismo semestre','El período no hace equivalentes las definiciones.']],'¿Están midiendo lo mismo?','El significado operacional del indicador debe ser comparable.')]);
      add('Enfoques, alcances y diseños','Diseños cuantitativos',[
        slide('Asociación, temporalidad y causalidad',
          '<p>Que un resultado ocurra después de un cambio no demuestra que ese cambio lo causó. Una <b>variable de confusión</b> puede influir tanto en la exposición o intervención como en el resultado. También hay efectos acumulados y retardos entre exposición y resultado: el proceso pudo comenzar antes de la intervención.</p>'+
          eg('Ejemplo de tecnología','<p>Después de actualizar un sistema aumentaron las solicitudes de soporte. Pero también creció el número de usuarios, se incorporaron participantes nuevos y cambió el tipo de solicitudes. Antes de atribuir el aumento a la actualización, examina estas explicaciones y el historial de uso.</p>')+
          '<p>Controla posibles factores de confusión mediante el diseño (aleatorización cuando sea viable, restricción, comparación adecuada) o el análisis (estratificación, ajuste por variables pertinentes). No se debe ajustar indiscriminadamente por cualquier variable: define el mecanismo causal y qué se midió antes de la exposición.</p>'),
        slide('Contrafactual y evaluación de impacto',
          '<p>El contrafactual es el resultado que habría ocurrido en ausencia de la intervención para la población y período de interés. No podemos observar simultáneamente ambas situaciones en la misma unidad. Un diseño debe aproximar esa comparación con supuestos explícitos.</p>'+
          tb(['Diseño','Qué aporta'],[['Experimento aleatorizado','Grupos comparables en expectativa; estima efecto bajo el diseño y sus supuestos.'],['Cuasiexperimento con grupo de comparación','Aproxima el contrafactual sin asignación aleatoria; exige justificar comparabilidad y supuestos.'],['Serie temporal interrumpida','Examina nivel y tendencia antes y después; considera estacionalidad, autocorrelación y otros cambios.'],['Antes y después sin comparación','Describe cambio; por sí solo no separa el efecto de otros factores.']])+
          eg('Ejemplo transversal','<p>Si mejoran las ventas tras un ajuste del sitio web, pregunta qué habría sucedido sin el ajuste. Compara, por ejemplo, con una versión concurrente sin el cambio mediante una prueba A/B correctamente asignada. Un año anterior no es automáticamente un contrafactual válido.</p>')+
          ref(links.causal,'Hernán y Robins, Causal Inference: What If'))
      ],[question('Asociación, temporalidad y causalidad','Después de lanzar una plataforma disminuye el tiempo de atención. También aumentó el personal. ¿Qué conclusión es válida?','Hay un cambio observado; hay que examinar factores alternativos antes de atribuirlo a la plataforma',[['La plataforma es la única causa','Coinciden otros cambios.'],['El personal es necesariamente la única causa','No se ha aislado ningún efecto.'],['No existe cambio alguno','El cambio descriptivo puede existir sin probar una causa.']],'Distingue secuencia temporal y efecto causal.','Una asociación temporal no permite descartar confusión.'),
      question('Contrafactual y evaluación de impacto','¿Qué intenta estimar una evaluación de impacto?','La diferencia entre el resultado con intervención y el que habría ocurrido sin ella',[['El resultado del año pasado únicamente','No garantiza un contrafactual válido.'],['El porcentaje más alto de un gráfico','No identifica efectos.'],['La opinión de quienes diseñaron la intervención','No sustituye la comparación.']],'Considera lo que no podemos observar directamente.','El contrafactual requiere un diseño y supuestos explícitos.')]);
      add('Describir datos: centro y dispersión','Tablas de frecuencia',[
        slide('Frecuencias, proporciones y tasas',
          '<p>Una frecuencia absoluta cuenta eventos. Una proporción divide casos que pertenecen al total por ese total. Una tasa de ocurrencia divide eventos por tiempo de exposición y expresa la velocidad de ocurrencia. Algunos indicadores se denominan tasas por convención y se calculan con otros denominadores; verifica siempre su ficha técnica.</p>'+
          tb(['Medida','Cálculo y ejemplo'],[['Frecuencia','20 fallas.'],['Proporción','20 de 200 equipos con al menos una falla = 10 %.'],['Tasa de eventos','20 fallas / 800 horas-equipo × 100 = 2,5 fallas por 100 horas-equipo.'],['Razón de tasas','Tasa B / tasa A; compara tasas, no solo conteos.']])+
          eg('Comparación justa','<p>A: 8 fallas en 400 horas-equipo = 2 por 100. B: 20 en 800 = 2,5 por 100. Los conteos aumentaron 150 %, pero las tasas aumentaron 25 %. No representan la misma afirmación.</p>')+
          ref(links.cdc,'CDC: descripción de datos, frecuencias y tasas')),
        slide('Variación absoluta, porcentual y efecto de una base pequeña',
          '<p>La variación absoluta es B − A; la relativa es (B − A) / A × 100 si A es distinto de cero. Reporta la base y ambos cambios. Con valores iniciales pequeños, una sola observación puede modificar mucho el porcentaje. Una base cero hace indefinido el cambio porcentual habitual.</p>'+
          eg('Solicitudes de servicio','<p>De 2 a 6: +4 solicitudes y +200 %. De 3 a 6: +3 y +100 %. La diferencia de una solicitud en el período de referencia cambia considerablemente la conclusión relativa. No indica por sí sola un error ni significa que el cambio sea irrelevante.</p>')),
        {h:'Simulador: conteos, tasas y cambio porcentual',w:'rigorRates'}
      ],[question('Frecuencias, proporciones y tasas','Una sede tiene 12 incidentes con 600 horas de operación y otra 18 con 1.200 horas. ¿Cuál tiene la mayor tasa?','La primera: 2 por cada 100 horas',[['La segunda, porque 18 es mayor que 12','Es un conteo; su exposición es mayor.'],['Son iguales','12/600 difiere de 18/1200.'],['No se puede calcular ninguna tasa','Ambos tiempos de exposición están disponibles.']],'Divide los eventos por el tiempo de operación.','La segunda tiene 1,5 incidentes por 100 horas.'),
      question('Variación absoluta, porcentual y efecto de una base pequeña','Un indicador pasa de 0 a 4 casos. ¿Qué variación debes reportar?','Cuatro casos adicionales; el cambio porcentual convencional no está definido',[['400 %','No se puede dividir por cero.'],['0 %','Sí hubo un incremento absoluto.'],['100 % necesariamente','La comparación porcentual no está definida.']],'Revisa el denominador del porcentaje.','El incremento absoluto se conoce aunque la variación relativa no esté definida.')]);
      add('Describir datos: centro y dispersión','Interpretar tablas y gráficos en 4 pasos',[
        slide('Series históricas, referencia y regresión a la media',
          '<p>Antes de interpretar una variación, mira varios períodos comparables. Identifica tendencia, estacionalidad, cambios de definición, valores atípicos y variabilidad normal. La <b>regresión a la media</b> es la tendencia estadística a observar un resultado posterior menos extremo cuando el valor inicial se seleccionó por ser extremo y las mediciones son imperfectamente correlacionadas. No es lo mismo que una regresión lineal ni prueba que todo cambio sea regresión a la media.</p>'+
          eg('Indicador de operación','<p>Situación hipotética: un equipo registró 12, 15, 14, 13, 3 y 12 fallas en seis años comparables. Usar solo 3 como referencia produce un +300 %. La serie completa muestra que 3 fue excepcionalmente bajo. Hace falta investigar qué ocurrió, no concluir automáticamente que el último año empeoró por una intervención.</p>')+
          ref(links.mean,'Barnett, van der Pols y Dobson (2005), Regression to the mean')),
        {h:'Simulador: elegir el período de referencia',w:'rigorSeries'}
      ],[question('Series históricas, referencia y regresión a la media','El año anterior fue inusualmente favorable. ¿Qué debes hacer antes de atribuir el empeoramiento a un cambio reciente?','Examinar la serie histórica comparable, la variabilidad y posibles cambios de medición',[['Comparar solo con el año más favorable','Puede exagerar la variación.'],['Afirmar que todo es regresión a la media','Es una posibilidad, no una prueba.'],['Eliminar el año sin justificación','La exclusión debe justificarse y documentarse.']],'Un valor extremo no siempre representa el patrón habitual.','El análisis requiere contexto histórico y explicación del dato extremo.')]);
      add('La campana de Gauss y la normalidad','Otras distribuciones: binomial y Poisson',[
        slide('Modelo de Poisson para conteos',
          '<p>Poisson es un modelo para el número de eventos durante una exposición definida. En su versión simple supone eventos independientes, tasa constante dentro del período considerado y varianza igual a la media. Con exposiciones diferentes, compara tasas incorporando el tiempo de exposición; no compares directamente los conteos. En regresión de Poisson se usa habitualmente el logaritmo de la exposición como offset.</p>'+
          '<p>Si la variabilidad supera la esperada (sobredispersión), los eventos están agrupados o existe dependencia temporal, revisa los supuestos y considera modelos alternativos, como el binomial negativo o métodos que modelen la dependencia. No todo dato de conteo sigue una Poisson.</p>'+
          eg('Ejemplo','<p>El número de averías por horas-equipo puede estudiarse mediante el modelo de Poisson si las condiciones son razonables; el número de estudiantes aprobados de un total fijo requiere otra modelización.</p>')+
          ref(links.poisson,'R: prueba exacta de tasas de Poisson'))
      ],[question('Modelo de Poisson para conteos','¿Qué debes comprobar antes de comparar tasas de incidentes con un modelo de Poisson simple?','Exposición, independencia y adecuación del modelo a la dispersión de los conteos',[['Que los conteos sean siempre mayores de 30','No es un requisito del modelo.'],['Que no existan denominadores','La exposición es necesaria para interpretar tasas.'],['Que los datos sean perfectamente normales','Poisson es una distribución discreta, no normal.']],'Cuenta eventos y considera el tiempo disponible para que ocurran.','El modelo depende de la forma de los datos y sus supuestos.')]);
      add('Estadística inferencial','Significativo no es lo mismo que importante',[
        slide('Razón de tasas, intervalo de confianza y precisión',
          '<p>Una razón de tasas de 1 significa igualdad; mayor que 1 indica una tasa superior en el grupo del numerador y menor que 1 una inferior. El intervalo de confianza expresa la incertidumbre del estimador bajo el método y sus supuestos. Con pocos eventos es frecuente que el intervalo sea amplio, incluso cuando excluye el valor nulo de 1.</p>'+
          eg('Ejemplo didáctico','<p>Una razón estimada de 2,4 con IC del 95 % [1,05; 8,2] sería incompatible con igualdad al nivel del 5 % bajo una prueba bilateral coherente con ese intervalo, pero compatible con magnitudes muy distintas. No permite afirmar que la tasa es exactamente 2,4 veces la otra, ni que la diferencia tenga una causa demostrada.</p>')+
          '<p>Para dos conteos Poisson independientes, con exposiciones conocidas, se puede calcular un intervalo exacto de la razón condicionando al total de eventos. Evita aplicar automáticamente un intervalo normal a conteos muy pequeños. En software R: <code>poisson.test(c(20,8), T=c(800,400), conf.level=.95)</code>. El orden B/A determina la interpretación.</p>'+
          ref(links.poisson,'R: poisson.test, comparación exacta de tasas'))
      ],[question('Razón de tasas, intervalo de confianza y precisión','Una razón de tasas es 2,4 y su IC 95 % es [1,05; 8,2]. ¿Cómo se interpreta?','El intervalo excluye 1, pero la magnitud estimada tiene poca precisión',[['La tasa necesariamente es exactamente 2,4 veces mayor','La estimación puntual es incierta.'],['La diferencia prueba causalidad','La inferencia estadística no identifica causalidad por sí sola.'],['El intervalo demuestra igualdad','No contiene el valor 1.']],'Observa tanto el valor nulo como la amplitud.','Significación estadística y precisión son conceptos distintos.')]);
      add('Gestión y apertura de datos','El plan de gestión de datos',[
        slide('Calidad, estados del registro y fecha de corte',
          '<p>Las fuentes administrativas cambian a medida que se notifican, validan, corrigen o descartan registros. Define qué estados se incluyen y si los períodos tienen el mismo grado de consolidación. No mezcles registros provisionales y confirmados sin identificarlo. Distingue fecha del evento, fecha de registro, fecha de validación y fecha de extracción.</p>'+
          tb(['Control','Pregunta de auditoría'],[['Definición','¿Qué condiciones debe cumplir un registro?'],['Estado','¿Está pendiente, confirmado, corregido o descartado?'],['Integridad','¿Hay faltantes, duplicados o cambios de cobertura?'],['Corte','¿Se descargaron ambas series en momentos comparables?'],['Trazabilidad','¿Se puede reproducir la consulta, filtro y versión de la base?']])+
          eg('Base de soporte técnico','<p>Un incidente ocurrido el 28 de junio puede registrarse el 2 de julio y verificarse el 5. El mes asignado depende de si se estudia ocurrencia, carga de registro o validación. No son indicadores intercambiables.</p>')+
          ref(links.strobe,'STROBE: fuentes, medición y datos faltantes'))
      ],[question('Calidad, estados del registro y fecha de corte','La serie A usa casos confirmados y la B incluye todos los pendientes. ¿Qué procede?','Homologar criterios y cortes o informar explícitamente que no son comparables',[['Sumarlos sin distinguir estados','Mezclar categorías afecta la comparabilidad.'],['Borrar todos los registros recientes','La exclusión debe responder a criterios definidos.'],['Elegir la serie que apoye la hipótesis','Eso introduce sesgo de selección.']],'Revisa qué significa cada fila antes de contarla.','El estado y la consolidación del dato son parte de su calidad.')]);
      add('Resultados, discusión y conclusiones','Resultados',[
        slide('Presentación verificable de tablas y gráficos',
          '<p>Un gráfico científico permite verificar qué se mide, en quiénes, cuándo y con qué incertidumbre. Un título describe el indicador sin anticipar una causa ni orientar ideológicamente la interpretación.</p>'+
          tb(['Elemento','Qué debe mostrar'],[['Título y ejes','Indicador, unidad, escala y períodos; en barras, una base cero evita exagerar diferencias.'],['Datos y denominador','Valores exactos, población o exposición y tamaño de muestra cuando corresponda.'],['Método','Definición operacional, criterios de inclusión, transformaciones y método de cálculo.'],['Fuente','Entidad o base, versión y fecha de extracción; identifica si es provisional.'],['Incertidumbre','Intervalos, variabilidad o limitaciones relevantes; separa lo observado de la inferencia.']])+
          eg('De una afirmación a un resultado','<p>En lugar de «La nueva herramienta duplicó los fallos», usa «Incidentes por 100 horas de operación, períodos A y B». Presenta conteos, exposiciones y tasas; reserva la explicación de posibles causas para la discusión.</p>')+
          ref(links.strobe,'STROBE: resultados, estimaciones y precisión')),
        slide('Auditoría de conclusiones: de la evidencia a la afirmación',
          '<p>Antes de aceptar o publicar una conclusión, revisa la cadena completa:</p><ol><li>¿El indicador mide exactamente el concepto de la pregunta?</li><li>¿Los denominadores y las ventanas de comparación son adecuados?</li><li>¿La fuente, los filtros y el grado de consolidación son comparables?</li><li>¿El cambio se expresa con valores absolutos, relativos y referencias históricas?</li><li>¿Se cuantifica la incertidumbre y se justifican los supuestos del modelo?</li><li>¿El diseño sustenta una afirmación causal o solo una descripción/asociación?</li><li>¿El gráfico y sus fuentes permiten reproducir el cálculo?</li></ol>'+
          eg('Redacción fundamentada','<p>«Se observó un aumento de la tasa entre A y B. Su magnitud presenta incertidumbre; las series tienen limitaciones de consolidación y no se aisló el efecto de la intervención». Esta formulación distingue los datos de lo que aún falta demostrar.</p>'))
      ],[question('Presentación verificable de tablas y gráficos','Un gráfico de barras afirma que una herramienta causó pérdidas; no tiene escala, fuente ni denominador. ¿Qué solicitas primero?','Definición, escala, datos, denominadores, fecha de extracción y diseño que justifique la afirmación',[['Un título más llamativo','No mejora la verificabilidad.'],['Otro color para las barras','El problema no es estético.'],['Eliminar las cifras pequeñas','Puede distorsionar la evidencia.']],'Separa la calidad de la visualización de su conclusión.','La evidencia debe ser reproducible y la afirmación compatible con el diseño.')]);
    },
    addWidgets: W => {
      const fmt=(x,d=1)=>Number.isFinite(x)?x.toLocaleString('es-CO',{minimumFractionDigits:0,maximumFractionDigits:d}):'No definido';
      const pct=(a,b)=>a===0?'No definido':fmt((b-a)/a*100)+' %';
      W.rigorRates=el=>{
        el.innerHTML='<p>Ajusta los incidentes y las horas de operación. ¿Cambian igual las frecuencias y las tasas?</p><div class="rng"><label>Incidentes A</label><input type="range" data-k="a" min="0" max="40" value="8"><output></output></div><div class="rng"><label>Horas A</label><input type="range" data-k="ta" min="100" max="2000" step="100" value="400"><output></output></div><div class="rng"><label>Incidentes B</label><input type="range" data-k="b" min="0" max="40" value="20"><output></output></div><div class="rng"><label>Horas B</label><input type="range" data-k="tb" min="100" max="2000" step="100" value="800"><output></output></div><div class="read" data-result aria-live="polite"></div>';
        const inputs=[...el.querySelectorAll('input')];
        const draw=()=>{const v={};inputs.forEach(i=>{v[i.dataset.k]=+i.value;i.nextElementSibling.textContent=i.value});const a=v.a/v.ta*100,b=v.b/v.tb*100;
          el.querySelector('[data-result]').innerHTML='<p><b>Frecuencias:</b> '+v.a+' → '+v.b+' incidentes. Variación: '+fmt(v.b-v.a,0)+' ('+pct(v.a,v.b)+').</p><p><b>Tasas:</b> '+fmt(a,2)+' → '+fmt(b,2)+' incidentes por 100 horas. Variación: '+fmt(b-a,2)+' por 100 h ('+pct(a,b)+').</p><p><b>Razón de tasas B/A:</b> '+(a===0?'No definida con tasa inicial cero':fmt(b/a,3))+'</p><p><small>Los conteos dependen de la exposición. Este cálculo es descriptivo; no demuestra un efecto causal.</small></p>'};
        inputs.forEach(i=>i.addEventListener('input',draw));draw();
      };
      W.rigorSeries=el=>{
        const data=[12,15,14,13,3,12];
        el.innerHTML='<p>Serie hipotética de incidentes por 1.000 horas de operación en seis períodos comparables. Cambia la referencia para evaluar el último período.</p><div data-bars></div><div class="rng"><label>Referencia</label><select style="max-width:100%;font:inherit"><option value="4">Período 5: 3</option><option value="3">Período 4: 13</option><option value="2">Período 3: 14</option><option value="1">Período 2: 15</option><option value="0">Período 1: 12</option><option value="mean">Promedio de períodos 1 a 5</option></select></div><div class="read" data-result aria-live="polite"></div>';
        const sel=el.querySelector('select');
        const draw=()=>{const n=sel.value==='mean'?data.slice(0,5).reduce((a,b)=>a+b,0)/5:data[+sel.value];
          el.querySelector('[data-bars]').innerHTML=data.map((x,i)=>'<div style="display:grid;grid-template-columns:4.2em 1fr 2.1em;align-items:center;gap:.5rem;margin:.35rem 0"><span>P '+(i+1)+'</span><div style="background:var(--line,#dbe1e8);height:17px;border-radius:3px;overflow:hidden"><div style="height:100%;width:'+x/15*100+'%;background:'+(i===5?'var(--navy2,#24496e)':sel.value===String(i)?'#f0a500':'#a8bccf')+'"></div></div><b>'+x+'</b></div>').join('');
          el.querySelector('[data-result]').innerHTML='<p><b>Referencia:</b> '+fmt(n,2)+' · <b>Período 6:</b> 12.</p><p><b>Variación relativa:</b> '+pct(n,12)+'.</p><p><small>Seleccionar un período extremo cambia la comparación. La serie contextualiza el resultado; no demuestra por sí sola regresión a la media ni causalidad.</small></p>';
        };sel.addEventListener('change',draw);draw();
      };
    },
    addGlossary: GL=>GL.push(
      [0,'Definición operacional','Regla explícita que determina cómo medir una variable o clasificar un evento.'],
      [0,'Frecuencia absoluta','Número de observaciones o eventos registrados.'],
      [1,'Proporción','Parte de un total elegible, expresada habitualmente como porcentaje.'],
      [1,'Tasa de ocurrencia','Eventos por unidad de tiempo de exposición; permite ajustar por diferencias de exposición.'],
      [1,'Razón de tasas','Cociente entre dos tasas comparables; 1 indica igualdad.'],
      [1,'Fecha de corte','Momento hasta el cual se incluyen o extraen los registros.'],
      [1,'Regresión a la media','Tendencia de una medición extrema seleccionada a ser seguida por otra menos extrema bajo ciertas condiciones de correlación.'],
      [2,'Confusión','Distorsión de una relación causal al no considerar adecuadamente causas comunes de la exposición y el resultado.'],
      [2,'Contrafactual','Resultado que habría ocurrido bajo una alternativa de exposición o intervención.'],
      [2,'Sobredispersión','Variabilidad de los conteos superior a la esperada por un modelo de Poisson simple.']
    )
  };
})();

/* Procedimiento práctico de consistencia y fiabilidad. */
(function(){
  const R=window.InvestigRigor;
  const originalContent=R.addContent,originalWidgets=R.addWidgets,originalGlossary=R.addGlossary;
  const source=(url,title)=>'<p><small>Fuente: <a href="'+url+'" target="_blank" rel="noopener noreferrer">'+title+'</a>.</small></p>';
  const refs={
    jamovi:'https://jamovi.readthedocs.io/es/latest/jmv/jmv_reliability/',
    alpha:'https://pmc.ncbi.nlm.nih.gov/articles/PMC4205511/',
    uva:'https://library.virginia.edu/data/articles/using-and-interpreting-cronbachs-alpha',
    dq:'https://www.who.int/publications/i/item/9789240047389'
  };
  const q=(sh,question,answer,other,why)=>({q:question,ops:[[answer,''],...other],ok:0,pista:'Revisa la definición y los pasos del análisis.',por:why,sh});
  R.addContent=c=>{
    originalContent(c);
    const {addS,addQ,tb,eg}=c;
    const s=(h,b)=>({h,b});
    addS('Técnicas, instrumentos y ética','Confiabilidad con alfa de Cronbach',[
      s('Alfa global, alfa por dimensión y consistencia interna',
        '<p>El alfa de Cronbach estima la consistencia de las puntuaciones obtenidas al combinar varios ítems. No equivale a validez del instrumento, ni demuestra que todos los ítems midan una única dimensión. Puede ser negativo si predominan covarianzas negativas; en ese caso hay que investigar la codificación y la estructura de la escala.</p>'+
        tb(['Nivel de evaluación','Qué debes calcular'],[['Escala completa','α de los ítems que integran un puntaje global, si tiene justificación teórica y evidencia de estructura compatible.'],['Dimensión o subescala','α y, cuando sea pertinente, ω de McDonald por cada dimensión.'],['Cada ítem','Correlación ítem-resto corregida, α de la escala sin ese ítem, distribución de respuestas, media, desviación y datos faltantes.']])+
        '<p><b>Fórmula:</b> α = k/(k − 1) × (1 − Σ varianzas de los ítems / varianza del puntaje total), donde k es el número de ítems. Una escala con un solo ítem o con puntaje total constante no permite calcularlo mediante esta fórmula.</p>'+
        '<p>Un α cercano o superior a 0,70 suele usarse como referencia inicial, no como regla universal. Depende del propósito de la medida, el número de ítems y la muestra. Examina la dimensionalidad; el alfa como estimador de fiabilidad exige supuestos (aproximadamente tau-equivalencia y errores no correlacionados). Considera omega con un modelo adecuado si las cargas son diferentes. Reporta el tamaño muestral y un intervalo de confianza cuando sea posible.</p>'+
        source(refs.alpha,'Tavakol y Dennick (2011), Making sense of Cronbach’s alpha')+
        source(refs.uva,'Universidad de Virginia: uso e interpretación del alfa'))
    ]);
    addQ('Técnicas, instrumentos y ética',[q('Alfa global, alfa por dimensión y consistencia interna','Una escala tiene dos dimensiones teóricamente distintas y un alfa global de 0,88. ¿Qué debes hacer?','Evaluar la estructura y calcular la fiabilidad de cada dimensión; interpretar el total solo si está justificado.',[['Concluir que es unidimensional','El alfa no demuestra unidimensionalidad.'],['Afirmar que todos los ítems son válidos','La consistencia interna no sustituye la evidencia de validez.'],['Excluir automáticamente la dimensión de menor alfa','Revisa contenido, estructura y finalidad.']],'El alfa global puede ocultar diferencias por dimensión.')]);
    addS('Construir tu propio instrumento','Análisis de ítems: qué pregunta sirve y cuál no',[
      s('Paso a paso: preparar la base y calcular el alfa en Jamovi',
        '<ol><li><b>Construye la matriz:</b> una fila por participante y una columna por ítem (I1, I2…). Conserva el ID en columna aparte. Identifica las dimensiones en el libro de códigos.</li><li><b>Revisa los datos:</b> asigna el nivel de medición según corresponda, comprueba valores permitidos, faltantes, ítems sin variación y duplicados. Define el tratamiento de datos faltantes; no uses 0 para ausencia si 0 no pertenece a la escala.</li><li><b>Invierte los ítems redactados en sentido contrario</b> antes del cálculo. Por ejemplo, en Likert de 1 a 5: nuevo valor = 6 − valor original. Conserva la columna original. No inviertas un ítem solo porque su correlación sea negativa: primero comprueba su redacción y el protocolo.</li><li>Abre el CSV o XLSX en <a href="https://www.jamovi.org/" target="_blank" rel="noopener noreferrer">Jamovi</a> (gratuito). En <b>Analyses → Factor → Reliability Analysis</b> selecciona los ítems de la escala o de la dimensión, no el ID ni el puntaje total.</li><li>En <b>Scale Statistics</b>, marca Cronbach’s α, y McDonald’s ω si corresponde. En <b>Item Statistics</b>, marca <i>Item-rest correlation</i>, <i>Cronbach’s α (if item dropped)</i>, media y desviación estándar. Revisa el gráfico de correlaciones si está disponible.</li><li>Si no recodificaste previamente, usa la opción de ítems invertidos (Reverse Scaled Items) según el programa. <b>No recodifiques dos veces.</b></li><li>Repite el análisis para cada dimensión y conserva la tabla de resultados antes y después de cualquier decisión. Documenta n válido, ítems, datos faltantes, versión y criterio de revisión.</li></ol>'+
        '<p>SPSS ofrece una ruta equivalente: Analizar → Escala → Análisis de fiabilidad → modelo Alfa → Estadísticos → elemento, escala y escala si se elimina el elemento.</p>'+
        source(refs.jamovi,'Documentación de Jamovi: Reliability Analysis')),
      s('Cómo interpretar la tabla de comportamiento de cada ítem',
        '<p>Un ítem no tiene su propio alfa de Cronbach aislado. La columna habitual «alfa si se elimina el ítem» corresponde a <b>la escala restante</b>. El laboratorio siguiente calcula ambas métricas con la misma muestra para que sean comparables.</p>'+
        tb(['Estadístico por ítem','Qué hacer con el resultado'],[['Correlación ítem-resto','Correlaciona el ítem con la suma de los demás, sin incluirse a sí mismo. Menor de 0,30 o negativo: señal orientativa para revisar redacción, recodificación, contenido y estructura.'],['Alfa sin el ítem','Compara con α original calculado en las mismas personas. Un aumento notable genera una pregunta, no una orden de eliminar.'],['Desviación estándar y distribución','Una dispersión muy baja o respuestas concentradas en una sola categoría pueden indicar poca discriminación; estudia también efectos techo/suelo.'],['Datos faltantes','Observa cuántos no contestaron y si se concentran en un grupo o ítem.'],['Correlaciones y factorial','Correlaciones muy altas entre ítems pueden sugerir redundancia; revisa cargas y posibles dimensiones.']])+
        eg('Ejemplo de lectura','<p>Supón un alfa de 0,72 para una dimensión. Un ítem tiene correlación ítem-resto = −0,42 y al retirarlo el alfa sería 0,86. Primero confirma que fue recodificado correctamente y revisa su contenido. Si se cambió la pregunta, aplica otro piloto. Conserva la cobertura del constructo y no selecciones preguntas solo por maximizar α.</p>')+
        '<p>La correlación ítem-resto y el índice de dificultad para respuestas correctas/incorrectas pertenecen al análisis clásico de ítems; no confundas dificultad de una prueba de conocimientos con satisfacción en una escala Likert.</p>'+
        source(refs.alpha,'Tavakol y Dennick: interpretación del alfa')),
      s('Cómo calcularlo en Excel o Google Sheets',
        '<p>Para una dimensión de cuatro ítems en B:E y respuestas de las filas 2 a 25 (sin faltantes en este ejemplo):</p>'+
        tb(['Paso','Fórmula / acción'],[['Invertir, si el ítem D es inverso','=6-D2 en una columna nueva; sustituye D por el ítem recodificado en el análisis.'],['Puntaje total (F2)','=SUMA(B2:E2). Copia hasta F25. Trabaja sobre los ítems ya codificados en la misma dirección.'],['Alfa global de estos 4 ítems','=4/3*(1-(VAR.S(B2:B25)+VAR.S(C2:C25)+VAR.S(D2:D25)+VAR.S(E2:E25))/VAR.S(F2:F25))'],['Total sin I1 (G2)','=F2-B2. Copia hasta G25.'],['Correlación ítem-resto de I1','=COEF.DE.CORREL(B2:B25;G2:G25)'],['Alfa sin I1','=3/2*(1-(VAR.S(C2:C25)+VAR.S(D2:D25)+VAR.S(E2:E25))/VAR.S(G2:G25))']])+
        '<p>Repite las dos últimas operaciones para cada ítem. En inglés las funciones se llaman SUM, VAR.S y CORREL. El separador depende de la configuración regional. Asegúrate de usar los mismos casos completos para la escala y todos sus escenarios de eliminación. Para otras estrategias de faltantes, consulta el método de estimación.</p>'),
      {h:'Laboratorio: alfa global y diagnóstico de ítems',w:'alphaRigor'},
      s('Cómo reportar la revisión de fiabilidad',
        '<p>En metodología informa la estructura de la escala, opciones de respuesta, recodificación, muestra (piloto y/o aplicación), software y criterios. En resultados presenta α por escala y por dimensión que tenga sentido interpretar, junto con n, número de ítems, omega si procede, intervalos cuando se estimen y una tabla de diagnóstico individual. No confundas las estadísticas con una prueba de validez ni omitas decisiones sobre ítems.</p>'+
        eg('Modelo de redacción','<p>«Se estimó la consistencia interna de cada dimensión mediante α de Cronbach. Se revisaron las correlaciones ítem-resto y el cambio de α al retirar cada pregunta; las decisiones se contrastaron con la evidencia de contenido y estructura. Los ítems revisados se sometieron a una nueva prueba piloto». Agrega aquí tus resultados reales, n, versión de la escala y procedimiento ante faltantes.</p>'))
    ]);
    addQ('Construir tu propio instrumento',[
      q('Cómo interpretar la tabla de comportamiento de cada ítem','Si la correlación ítem-resto es negativa y el alfa sube al excluir ese ítem, ¿cuál es el primer paso?','Revisar la codificación y el contenido del ítem antes de tomar una decisión.',[['Eliminarlo inmediatamente','El aumento de alfa no basta para decidir.'],['Invertirlo siempre','Solo se invierte si está definido en el sentido opuesto.'],['Calcular el alfa del ítem solo','Un alfa requiere varios ítems.']],'La estadística señala un problema potencial y exige revisión metodológica.'),
      q('Cómo calcularlo en Excel o Google Sheets','¿Cómo obtienes la correlación ítem-resto corregida de I1?','Correlacionando I1 con la suma de todos los demás ítems de su escala.',[['Correlacionando I1 con el total que lo incluye','Esto infla artificialmente la relación.'],['Promediando las respuestas de I1','No calcula correlación.'],['Correlacionando I1 con su propio cuadrado','No evalúa el resto de la escala.']],'El total corregido excluye el propio ítem.'),
      q('Paso a paso: preparar la base y calcular el alfa en Jamovi','En una escala de 1 a 5, ¿cómo recodificas un ítem inverso que tiene respuesta 2?','4, aplicando 6 − 2.',[['2, dejando el mismo valor','El sentido de la puntuación no cambiaría.'],['−2','La escala quedaría fuera de rango.'],['3','La fórmula es 6 menos la respuesta.']],'La transformación conserva el rango e invierte el sentido.')
    ]);
    addS('Análisis cuantitativo de principio a fin','Limpiar y preparar la base',[
      s('Consistencia interna de los datos: reglas de validación',
        '<p>La consistencia lógica comprueba que no existan contradicciones entre valores que deberían guardar una relación. Es diferente de la consistencia psicométrica de un conjunto de ítems. No se calcula con alfa de Cronbach.</p>'+
        tb(['Regla','Ejemplo de verificación','Acción'],[['Dominio','El ítem debe tener un valor de 1 a 5.','Marcar valores fuera de rango; verificar fuente.'],['Integridad entre variables','Una fecha de cierre no puede preceder a la fecha de apertura.','Revisar ambas fechas; no corregir por intuición.'],['Coherencia de partes y totales','Aprobados + no aprobados = matriculados evaluados, si son categorías exhaustivas y excluyentes.','Conciliar las categorías y el denominador.'],['Identificadores','Un registro de estudiante no debe repetirse para el mismo evento si es único por diseño.','Verificar duplicados con clave compuesta.'],['Coherencia temporal','Dos períodos deben utilizar criterios y fechas equivalentes.','Comparar fichas técnicas, cortes y series.'],['Coherencia entre fuentes','El conteo agregado debe corresponder a los registros elegibles de origen.','Reproducir filtros y conciliación.']])+
        '<p><b>Cómo hacerlo en Excel:</b> si B2 es apertura y C2 cierre, revisa con <code>=SI(O(B2="";C2="");"FALTANTE";SI(C2&lt;B2;"REVISAR";"OK"))</code>. Si D2 y E2 son categorías y F2 el total, usa <code>=SI(SUMA(D2:E2)=F2;"OK";"REVISAR")</code> después de verificar que no falten valores. Filtra las alertas y contrástalas con la fuente original.</p>'+
        '<p>Crea una bitácora con ID, regla, valor original, evidencia, acción, responsable y fecha. Conserva la base original y una versión depurada. Las alertas no implican fraude o error automáticamente: documenta las excepciones reales.</p>'+
        source(refs.dq,'OMS: metodología de revisión de la calidad de datos'))
    ]);
    addQ('Análisis cuantitativo de principio a fin',[q('Consistencia interna de los datos: reglas de validación','Una fila tiene fecha de cierre anterior a la apertura. ¿Qué debes hacer?','Marcar la inconsistencia y contrastarla con la fuente antes de modificarla.',[['Calcular el alfa de Cronbach para detectar el error','El alfa estudia consistencia psicométrica de puntuaciones.'],['Cambiar la fecha para que coincida','No debes inventar valores.'],['Eliminar todas las filas de ese mes','No es una decisión justificada.']],'Las reglas de validación detectan contradicciones; la revisión de fuente confirma el dato.')]);
  };
  const mean=a=>a.reduce((p,n)=>p+n,0)/a.length;
  const vari=a=>a.length<2?NaN:a.reduce((p,n)=>p+(n-mean(a))**2,0)/(a.length-1);
  const corr=(a,b)=>{const da=vari(a),db=vari(b);return da>0&&db>0?a.reduce((p,n,i)=>p+(n-mean(a))*(b[i]-mean(b)),0)/(a.length-1)/Math.sqrt(da*db):NaN};
  const sum=a=>a.reduce((p,n)=>p+n,0);
  const alpha=(rows,cols)=>{
    if(rows.length<2||cols.length<2)return NaN;
    const total=rows.map(r=>sum(cols.map(i=>r[i]))),v=vari(total);if(!(v>0))return NaN;
    return cols.length/(cols.length-1)*(1-sum(cols.map(i=>vari(rows.map(r=>r[i]))))/v);
  };
  const fixed=x=>Number.isFinite(x)?x.toLocaleString('es-CO',{minimumFractionDigits:3,maximumFractionDigits:3}):'—';
  const clamp=n=>Math.max(1,Math.min(5,n));
  const example=Array.from({length:24},(_,i)=>{
    const a=(i*7%5)+1,b=((i*11+Math.floor(i/4))%5)+1;
    const noise=(n,j)=>clamp(n+((i*(j+3)+j)%5===0?1:(i*(j+1)+j)%7===0?-1:0));
    return [noise(a,1),noise(a,2),6-noise(a,3),((i*13+Math.floor(i/3))%5)+1,noise(b,4),noise(b,5),noise(b,6),noise(b,7)];
  });
  const csv=()=>['I1;I2;I3;I4;I5;I6;I7;I8',...example.map(r=>r.join(';'))].join('\n');
  R.addWidgets=W=>{
    originalWidgets(W);
    W.alphaRigor=el=>{
      el.innerHTML='<p>Calcula el alfa y revisa cada pregunta con respuestas Likert de 1 a 5. Usa la base de práctica (24 participantes simulados) o pega tus datos sin identificadores.</p>'+
        '<div class="field"><label>Base de datos (encabezados I1 a I8)</label><textarea rows="7" style="width:100%;font:inherit;font-family:monospace;box-sizing:border-box" data-csv aria-label="Matriz de respuestas"></textarea><p><small>Una fila por participante, separada por punto y coma, coma o tabulación. Las celdas vacías o NA se tratan como faltantes. No introduzcas nombres ni datos identificables.</small></p></div>'+
        '<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn" data-reset>Usar ejemplo</button><button class="btn" data-download>Descargar ejemplo CSV</button></div>'+
        '<div class="field"><label>Escala a evaluar</label><select data-scale style="max-width:100%;font:inherit"><option value="a">Dimensión A · I1–I4</option><option value="b">Dimensión B · I5–I8</option><option value="all">Escala completa · I1–I8</option></select></div>'+
        '<p><label><input type="checkbox" data-invert> Recodificar I3 (ítem inverso, solo si corresponde)</label></p>'+
        '<p><label><input type="checkbox" data-drop> Explorar la exclusión de I4</label></p>'+
        '<button class="btn" data-calc>Calcular confiabilidad</button><div data-res aria-live="polite" style="margin-top:12px"></div>';
      const get=x=>el.querySelector('[data-'+x+']'),area=get('csv');
      const parse=()=>{
        const lines=area.value.trim().split(/\r?\n/).filter(x=>x.trim());if(lines.length<3)throw Error('Se requieren encabezados y al menos dos filas de respuestas.');
        const separator=lines[0].includes(';')?';':lines[0].includes('\t')?'\t':',';
        const headers=lines.shift().split(separator).map(s=>s.trim().toUpperCase());
        if(headers.length!==8||headers.some((h,i)=>h!=='I'+(i+1)))throw Error('Los encabezados deben ser I1 a I8, en ese orden. Usa el ejemplo como plantilla.');
        return lines.map((line,j)=>{const x=line.split(separator);if(x.length!==8)throw Error('La fila '+(j+2)+' no tiene ocho campos.');return x.map((v,k)=>{const z=v.trim();if(z===''||z.toUpperCase()==='NA')return null;const n=Number(z);if(!Number.isInteger(n)||n<1||n>5)throw Error('Revisa la fila '+(j+2)+', I'+(k+1)+': se admiten enteros de 1 a 5 o faltantes.');return n;})});
      };
      const run=()=>{
        try{
          let data=parse();if(get('invert').checked)data=data.map(r=>r.map((n,i)=>i===2&&n!==null?6-n:n));
          let cols=get('scale').value==='a'?[0,1,2,3]:get('scale').value==='b'?[4,5,6,7]:[0,1,2,3,4,5,6,7];
          const complete=data.filter(r=>cols.every(i=>r[i]!==null)),original=alpha(complete,cols);if(get('drop').checked)cols=cols.filter(i=>i!==3);
          // Keep the same complete cases when comparing removal, including every hypothetical removal.
          if(complete.length<2)throw Error('No hay suficientes casos completos para los ítems seleccionados.');
          const a=alpha(complete,cols);
          const rows=cols.map(i=>{const others=cols.filter(j=>j!==i),item=complete.map(r=>r[i]),rest=complete.map(r=>sum(others.map(j=>r[j]))),r=corr(item,rest),del=alpha(complete,others),miss=data.filter(r=>r[i]===null).length,dist=[1,2,3,4,5].map(v=>item.filter(x=>x===v).length);
            return '<tr><th scope="row">I'+(i+1)+'</th><td>'+fixed(mean(item))+'</td><td>'+fixed(Math.sqrt(vari(item)))+'</td><td>'+fixed(r)+'</td><td>'+fixed(del)+'</td><td>'+miss+'</td><td>'+dist.join(' / ')+'</td><td>'+(Number.isFinite(r)?r<0?'Revisar sentido/codificación':r<0.30?'Revisar relación con la escala':'Sin alerta por este criterio':'Sin variación o no calculable')+'</td></tr>';
          }).join('');
          get('res').innerHTML='<div class="read"><p><b>Alfa de Cronbach:</b> '+fixed(a)+' · <b>Casos completos:</b> '+complete.length+' de '+data.length+' · <b>Ítems:</b> '+cols.length+'</p>'+
            (get('drop').checked?'<p>Alfa de referencia antes de explorar la exclusión: '+fixed(original)+'. Se conserva el mismo conjunto de participantes.</p>':'')+
            '<p><small>Para la escala total, interpreta el alfa solo cuando exista justificación de un puntaje global. No hay un umbral universal.</small></p></div>'+
            '<div style="overflow-x:auto"><table style="width:100%;font:inherit;border-collapse:collapse"><thead><tr><th>Ítem</th><th>Media</th><th>DE</th><th>r ítem-resto</th><th>α sin ítem</th><th>Faltantes</th><th>Frecuencia 1/2/3/4/5</th><th>Revisión orientativa</th></tr></thead><tbody>'+rows+'</tbody></table></div>'+
            '<p><small>Las métricas y frecuencias de respuesta usan los mismos casos completos; faltantes se cuentan en toda la matriz. DE y alfa usan varianza muestral. Un guion significa que el estimador no se puede calcular. La alerta de r menor que 0,30 es orientativa; revisa teoría, validez de contenido, dimensionalidad y datos antes de retirar un ítem. Esta práctica calcula alfa clásico; utiliza Jamovi u otro software estadístico para omega e intervalos.</small></p>'+
            '<p><b>Ejercicio:</b> calcula A sin invertir I3, vuelve a calcular invirtiéndolo, y explora I4. Compara ambos resultados con B y explica qué cambia y por qué. No elijas la versión únicamente por el valor de alfa.</p>';
        }catch(e){get('res').textContent=e.message;}
      };
      area.value=csv();get('reset').onclick=()=>{area.value=csv();get('scale').value='a';get('invert').checked=false;get('drop').checked=false;run()};
      get('calc').onclick=run;['scale','invert','drop'].forEach(x=>get(x).onchange=run);
      get('download').onclick=()=>{const url=URL.createObjectURL(new Blob(['\ufeff'+csv()],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='practica-alfa-cronbach.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
      run();
    };
  };
  R.addGlossary=GL=>{originalGlossary(GL);GL.push(
    [1,'Correlación ítem-resto corregida','Correlación de un ítem con el puntaje de su escala excluyendo el propio ítem.'],
    [1,'Alfa si se elimina el ítem','Alfa estimado para los ítems restantes, con los casos comparables. No es un alfa individual.'],
    [1,'Ítem inverso','Pregunta cuya puntuación original sigue una dirección opuesta a la del constructo; requiere recodificación según el diseño.'],
    [1,'Consistencia lógica de datos','Coherencia entre valores relacionados según reglas de dominio, integridad, temporalidad o agregación.']
  )};
})();
