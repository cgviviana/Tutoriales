/* Simulaciones didácticas originales: no son copias de las interfaces comerciales. */
(function(){
'use strict';
const results={
  "laura": {
    "n": 240,
    "mean": 32.50416666666667,
    "median": 32.0,
    "sd": 12.147282326590455,
    "missing": 0,
    "nA": 120,
    "nB": 120,
    "meanA": 3.6175,
    "meanB": 3.5341666666666667,
    "r": 0.23745798794111686,
    "rp": 0.00020504335232649396,
    "sw": 0.9779216678937701,
    "swp": 0.0008505362525498524,
    "t": 12.471845924198588,
    "tp": 7.878360107660581e-28,
    "diff": 0.17791666666666667,
    "ci": [
      0.14981456736506868,
      0.20601876596826466
    ],
    "dz": 0.805054192681433,
    "welch": 1.538732414710422,
    "wp": 0.12521130139645828,
    "u": 8020.0,
    "up": 0.12646451083987906,
    "spearman": 0.1654397205138983,
    "sp": 0.01024892433760539,
    "slope": 0.008223904070008886,
    "r2": 0.056386296037043586,
    "alpha": 0.8629192359753345,
    "itemrest": [
      0.7562452846873775,
      0.7417784368058968,
      0.723466060864784
    ],
    "efa": [
      [
        0.8476826656187162,
        -0.006062542068987876
      ],
      [
        0.8490955018963026,
        -0.017793595285948777
      ],
      [
        0.7787055350699865,
        0.058756078331579496
      ],
      [
        0.00930883457254945,
        0.791481748285099
      ],
      [
        0.05625158945949994,
        0.7666174348336863
      ],
      [
        0.08221445631240397,
        0.8621746544168954
      ]
    ],
    "cfa": {
      "chi": 15.734721973315741,
      "df": 8,
      "cfi": 0.9763720441119527,
      "rmsea": 0.0901371618987618,
      "rho": 0.2625217359551541,
      "loadings": [
        [
          0.8555312867332733,
          0.0
        ],
        [
          0.7959907066606158,
          0.0
        ],
        [
          0.8201769030533732,
          0.0
        ],
        [
          0.0,
          0.8358487273242412
        ],
        [
          0.0,
          0.7707201252583975
        ],
        [
          0.0,
          0.8116029645318577
        ]
      ]
    },
    "eigen": [
      2.4873984213127716,
      2.183308029469945,
      0.39895692976961633,
      0.35236131441052787,
      0.29902720481860623,
      0.27894810021853106
    ]
  },
  "nuevo": {
    "n": 240,
    "mean": 33.5125,
    "median": 33.5,
    "sd": 12.602377822389023,
    "missing": 0,
    "nA": 120,
    "nB": 120,
    "meanA": 3.6875,
    "meanB": 3.5516666666666667,
    "r": 0.16555822550027097,
    "rp": 0.010193934269572394,
    "sw": 0.9813906944941178,
    "swp": 0.0030617187591589993,
    "t": 14.184505638202559,
    "tp": 1.5223995394312446e-33,
    "diff": 0.2175,
    "ci": [
      0.18729367263720637,
      0.24770632736279363
    ],
    "dz": 0.9156059018490621,
    "welch": 2.497194640669592,
    "wp": 0.013204487334968802,
    "u": 8389.5,
    "up": 0.026582556070977047,
    "spearman": 0.15144858228364302,
    "sp": 0.018897889508063488,
    "slope": 0.0055954333692173255,
    "r2": 0.027409526030798534,
    "alpha": 0.8626935171746497,
    "itemrest": [
      0.7054928574120773,
      0.7543209869094143,
      0.7592201168036992
    ],
    "efa": [
      [
        0.754552698948212,
        0.08371427991247879
      ],
      [
        0.8774298109460867,
        0.12068584304176923
      ],
      [
        0.851018187013507,
        0.10836706398052134
      ],
      [
        0.1459027504929033,
        0.8335846133306676
      ],
      [
        0.04794236046395455,
        0.830860724841754
      ],
      [
        0.17926290084373478,
        0.7551426024980306
      ]
    ],
    "cfa": {
      "chi": 3.028505790424953,
      "df": 8,
      "cfi": 1.0,
      "rmsea": 0.0,
      "rho": 0.23142342689978174,
      "loadings": [
        [
          0.7838477751143014,
          0.0
        ],
        [
          0.8032900100294188,
          0.0
        ],
        [
          0.8516156420572281,
          0.0
        ],
        [
          0.0,
          0.7632394611342068
        ],
        [
          0.0,
          0.6965107093156571
        ],
        [
          0.0,
          0.8716759769288648
        ]
      ]
    },
    "eigen": [
      2.9252600290161155,
      1.8029799039283938,
      0.41962318041648045,
      0.35883662203109334,
      0.2677562524497645,
      0.22554401215815303
    ]
  }
};
const f=x=>Number(x).toLocaleString('es-CO',{maximumFractionDigits:3});
const p=x=>x<.001?'p < 0,001':'p = '+f(x);
const A=results.laura,B=results.nuevo;
const docs={jamovi:{label:'jamovi',download:'https://www.jamovi.org/download.html',doc:'https://docs.jamovi.org/',desc:'Es una calculadora estadística gratuita. Cada fila es una persona; cada columna, una característica. En el programa, los análisis se eligen arriba y los resultados aparecen a la derecha.'},taguette:{label:'Taguette',download:'https://www.taguette.org/',doc:'https://www.taguette.org/getting-started.html',desc:'Es una herramienta gratuita de análisis cualitativo: subes textos, marcas frases y les pones etiquetas. Los documentos y códigos se organizan a un lado; el texto se lee al otro.'},sheets:{label:'Google Sheets / Excel',download:'https://sheets.google.com/',doc:'https://support.google.com/docs/answer/1272900',desc:'Una hoja de cálculo organiza información por filas y columnas. Sheets se usa en el navegador; Excel puede abrir los mismos CSV. Aquí practicaremos con los nombres de Sheets en inglés.'}};
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const link=(url,name,dl=false)=>'<a href="'+esc(url)+'" '+(dl?'download':'target="_blank" rel="noopener"')+'>'+esc(name)+'</a>';
const file=(file,label)=>link('./'+file,label,true);
const step=(q,ok,es,bad,bades,why)=>({q,ok,es,bad,bades,why});
const jbase=[step('Abre la base de datos inventada.','Open','Abrir','Save','Guardar','Guardar crea una copia de la sesión; primero abre el CSV.'),step('Ahora entra a los análisis.','Analyses','Análisis','Data','Datos','Data sirve para configurar datos; Analyses permite calcular.')];
const ex=()=>step('¿Dónde se resumen números?','Exploration','Exploración','Factor','Factor','Factor estudia dimensiones o escalas, no el promedio simple.');
const desc=()=>step('Elige el resumen estadístico.','Descriptives','Descriptivos','Correlation Matrix','Matriz de correlación','Correlation Matrix relaciona dos variables; aquí queremos describir una.');
const tt=()=>step('Busca la familia de pruebas t.','T-Tests','Pruebas t','Regression','Regresión','Regresión modela relaciones; estas notas se comparan por pares o grupos.');
const paired=()=>step('Las dos notas son de la misma persona.','Paired Samples T-Test','Prueba t para muestras pareadas','Independent Samples T-Test','Prueba t independiente','Independiente separa personas distintas. Aquí cada ID tiene pre y post.');
const indep=()=>step('A y B son grupos de personas distintas.','Independent Samples T-Test','Prueba t independiente','Paired Samples T-Test','Prueba t pareada','No se puede emparejar arbitrariamente a dos personas diferentes.');
const corr=()=>step('Busca relaciones entre variables numéricas.','Regression','Regresión','T-Tests','Pruebas t','No comparamos medias de grupos: buscamos una asociación.');
const cm=()=>step('Elige el análisis de asociación.','Correlation Matrix','Matriz de correlación','Linear Regression','Regresión lineal','La regresión añade un modelo predictivo. Ahora solo buscamos fuerza y dirección.');
const factor=()=>step('Los ítems forman una escala.','Factor','Factor','Exploration','Exploración','Descriptives no comprueba la coherencia interna de una escala.');
const reli=()=>step('Comprueba cómo se acompañan los ítems.','Reliability Analysis','Análisis de confiabilidad','Exploratory Factor Analysis','Análisis factorial exploratorio','El AFE explora dimensiones; aquí calculamos una medida de consistencia.');
const assign=(q,ok,es,bad,bades,why)=>step(q,ok,es,bad,bades,why);
const table=(h,rows)=>'<div class="ip-table"><table><thead><tr>'+h.map(x=>'<th>'+esc(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(x=>'<td>'+esc(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
const summary=r=>table(['Statistic / Estadístico','Valor'],[['N',r.n],['Mean / Media',f(r.mean)],['Median / Mediana',f(r.median)],['SD / Desviación estándar',f(r.sd)]]);
const correlation=r=>table(['Pearson r','p','N'],[[f(r.r),p(r.rp),r.n]]);
const reliability=r=>table(['Cronbach α','plan1: ítem-resto','plan2: ítem-resto','plan3: ítem-resto'],[[f(r.alpha),...r.itemrest.map(f)]]);
const pairedTable=r=>table(['Diferencia post − pre','IC 95 %','t','p','dᶻ'],[[f(r.diff),r.ci.map(f).join(' a '),f(r.t),p(r.tp),f(r.dz)]]);
const factorTable=r=>table(['Ítem','Factor 1','Factor 2'],r.efa.map((row,i)=>[['plan1','plan2','plan3','foco1','foco2','foco3'][i],...row.map(f)]))+table(['AFC: χ²','gl','CFI','RMSEA'],[[f(r.cfa.chi),r.cfa.df,f(r.cfa.cfi),f(r.cfa.rmsea)]]);
const quoteRows=[['E01','Apago las notificaciones y logro estudiar.','Concentración'],['E02','El viaje me deja poco tiempo para repasar.','Tiempo'],['E03','Hago un horario, pero el celular me distrae.','Planificación; concentración'],['E04','El calendario me ayuda a terminar a tiempo.','Planificación'],['E05','Me concentro mejor cuando dejo el teléfono lejos.','Concentración'],['E06','Aunque tengo horario, el transporte me retrasa.','Planificación; tiempo']];
const mr=r=>table(['Grupo','N','Promedio nota_post'],[['A',r.nA,f(r.meanA)],['B',r.nB,f(r.meanB)]]);
const matrix=r=>mr(r)+table(['Hallazgo numérico','Testimonio','Lectura integrada'],[['La media A es '+f(r.meanA)+', B '+f(r.meanB),'E03: horario y distracción','Un horario no elimina todos los obstáculos'],['Diferencia pre/post: '+f(r.diff),'E02: transporte limita tiempo','Explorar explicaciones; no atribuir causalidad']]);
const specs={
 variables:{tool:'jamovi',ask:'¿Más minutos de estudio se relacionan con mejores notas? Primero identifica las variables y formula H₀: r = 0.',steps:[step('Selecciona la columna grupo para configurar qué representa.','Data','Datos','Analyses','Análisis','Primero decide si el dato es categoría o número.'),step('Configura la columna.','Setup','Configurar','Save','Guardar','Guardar no cambia el tipo de medición.'),step('A y B son nombres de grupos, no cantidades.','Nominal','Nominal','Continuous','Continua','No hay distancia numérica entre A y B.'),...jbase.slice(1),corr(),cm(),assign('Añade las dos cantidades.','minutos_estudio + nota_post','Variables numéricas','id + grupo','Identificadores','Los IDs no miden magnitudes; grupo es nominal.')],out:correlation,answer:'La asociación es positiva, pequeña; no prueba que estudiar más cause mejores notas.',term:'Correlación: del latín correlatio, relación recíproca. Sirve para medir asociación, no causalidad.',challenge:'Con el caso Nuevo, calcula Pearson entre minutos_estudio y nota_post. Escribe r.',value:r=>r.r,ref:'https://docs.jamovi.org/spss2jamovi/s2j_correlation.html'},
 muestra:{tool:'jamovi',ask:'¿Cuántas personas tenemos realmente en cada grupo? ¿Equivale eso a representar una universidad?',steps:[...jbase,ex(),desc(),assign('Cuenta los datos disponibles por grupo.','grupo → Variables','Grupo a variables','id → Variables','ID a variables','ID distingue personas; grupo permite contar A y B.'),step('Activa la tabla de frecuencias.','Frequency tables','Tablas de frecuencia','Mean','Media','No tiene sentido promediar etiquetas A y B.')],out:r=>table(['Nivel','Frecuencia'],[['A',r.nA],['B',r.nB],['Total',r.n]]),answer:'Hay 240 registros ficticios, 120 por grupo. No sabemos si son representativos: faltaría el marco y método de selección. El tamaño planeado se calcula antes de recoger datos.',term:'Muestra: de mostrar; una parte que observamos de una población. Una frecuencia es cuántas veces aparece un valor.',challenge:'En el caso Nuevo, cuenta cuántos registros tiene el grupo B.',value:r=>r.nB,ref:'https://docs.jamovi.org/jmv/jmv_descriptives.html'},
 validar:{tool:'jamovi',ask:'¿Los tres ítems de planificación de mi cuestionario se comportan de forma coherente?',steps:[...jbase,factor(),reli(),assign('Agrupa solo los tres ítems de planificación.','plan1 + plan2 + plan3','Ítems','plan1 + foco1 + id','Mezcla','No mezcles constructos ni identificadores.'),step('Activa el coeficiente.','Cronbach’s α','Alfa de Cronbach','Mean','Media','La media no mide consistencia interna.')],out:reliability,answer:'Alfa cercana a '+f(A.alpha)+': buena consistencia para estos datos de práctica. No demuestra validez de contenido, equivalencia cultural ni estructura factorial.',term:'Alfa es la primera letra griega; Cronbach fue quien difundió este coeficiente en 1951. Estima consistencia interna bajo supuestos.',challenge:'Calcula alfa de los ítems plan1 a plan3 del nuevo caso. Escribe α.',value:r=>r.alpha,ref:'https://docs.jamovi.org/jmv/jmv_reliability.html'},
 construir:{tool:'jamovi',ask:'¿Qué ítem de mi nuevo instrumento de planificación merece revisarse primero?',steps:[...jbase,factor(),reli(),assign('Selecciona ítems de la misma dimensión.','plan1 + plan2 + plan3','Planificación','nota_pre + nota_post','Notas','Las calificaciones no son ítems de planificación.'),step('Mira la relación con el resto de la escala.','Item-rest correlation','Correlación ítem-resto','Cronbach’s α','Alfa global','Alfa global no identifica la relación de cada ítem con los demás.')],out:reliability,answer:'plan3 tiene el menor coeficiente del caso Laura, pero sigue siendo positivo. Revisa su redacción y evidencia antes de eliminarlo.',term:'Ítem viene del latín item, también; es cada pregunta de una escala. Consistencia ítem-resto compara el ítem con los demás.',challenge:'En el nuevo caso, escribe la correlación ítem-resto de plan1.',value:r=>r.itemrest[0],ref:'https://docs.jamovi.org/jmv/jmv_reliability.html'},
 descriptivos:{tool:'jamovi',ask:'¿Cuántos minutos suele estudiar el grupo de Laura?',steps:[...jbase,ex(),desc(),assign('Elige la columna de interés.','minutos_estudio → Variables','Minutos de estudio','grupo → Variables','Grupo','grupo es una etiqueta; no tiene media de minutos.'),step('Activa las medidas para describir centro y dispersión.','Mean · Median · Standard deviation','Media, mediana y desviación estándar','Shapiro-Wilk','Normalidad','Shapiro-Wilk no devuelve las tres medidas pedidas.')],out:summary,answer:'El centro es '+f(A.median)+' minutos (mediana); la variabilidad típica alrededor de la media es '+f(A.sd)+' minutos.',term:'Mediana viene del latín medianus, del medio. La media reparte el total; la desviación estándar expresa dispersión.',challenge:'En el nuevo caso, calcula la mediana de minutos_estudio.',value:r=>r.median,ref:'https://docs.jamovi.org/jmv/jmv_descriptives.html'},
 normalidad:{tool:'jamovi',ask:'¿Las diferencias nota_post − nota_pre parecen normales?',steps:[...jbase.slice(0,1),step('Crea una variable de diferencia.','Data → Add → Computed Variable','Datos → Calcular','Analyses → Factor','Análisis factorial','Necesitas una columna nueva con post menos pre.'),assign('Escribe una resta por cada ID.','nota_post - nota_pre','Diferencia','nota_post + nota_pre','Suma','La suma no representa el cambio.'),...jbase.slice(1),ex(),desc(),assign('Selecciona la nueva columna.','diferencia','Diferencia','nota_post','Nota final','Para la t pareada interesa la distribución de las diferencias.'),step('Revisa normalidad.','Shapiro-Wilk','Prueba de Shapiro-Wilk','Mean','Media','La media no evalúa normalidad.')],out:r=>table(['W','p'],[[f(r.sw),p(r.swp)]]),answer:'Aquí p es pequeña: hay evidencia contra una normal exacta. Revisa también el gráfico Q-Q, tamaño muestral y valores extremos; no decidas solo por p.',term:'Normal se relaciona con norma, un patrón. Shapiro y Wilk propusieron esta prueba en 1965 para contrastar normalidad.',challenge:'Calcula W para las diferencias del caso Nuevo.',value:r=>r.sw,ref:'https://docs.jamovi.org/jmv/jmv_descriptives.html'},
 inferencia:{tool:'jamovi',ask:'¿Cambió el promedio de las notas de los mismos estudiantes después del periodo de estudio?',steps:[...jbase,tt(),paired(),assign('Coloca post primero y pre segundo para interpretar post − pre.','nota_post + nota_pre → Paired Variables','Variables pareadas','grupo + nota_pre','Grupo y nota','Cada par debe incluir dos mediciones cuantitativas del mismo ID.'),step('Solicita incertidumbre y magnitud.','Mean difference · Confidence interval · Effect size','Diferencia, intervalo y tamaño de efecto','Descriptives','Descriptivos','El resumen por separado no cuantifica el cambio pareado.')],out:pairedTable,answer:'La diferencia estimada es '+f(A.diff)+' puntos. El IC 95 % excluye cero. Con datos inventados y sin diseño causal, solo hablamos de cambio observado; la normalidad no es exacta.',term:'Inferir, del latín inferre, es extraer una conclusión. El intervalo cuantifica incertidumbre y t contrasta una diferencia.',challenge:'En el caso Nuevo, calcula la diferencia media post − pre.',value:r=>r.diff,ref:'https://docs.jamovi.org/analyses/jg_22_t-test-paired.html'},
 elegir:{tool:'jamovi',ask:'Laura quiere comparar las notas finales de A y B: ¿qué prueba corresponde?',steps:[...jbase,tt(),indep(),assign('Asigna la nota y la categoría.','nota_post → Dependent Variables; grupo → Grouping Variable','Resultado y grupo','nota_pre + nota_post','Dos tiempos','La pregunta compara A y B, no pre y post.'),step('No imponemos igualdad de varianzas.','Welch’s','t de Welch','Student’s','t de Student','Student supone igualdad de varianzas; Welch no necesita ese supuesto.')],out:r=>mr(r)+table(['t Welch','p'],[[f(r.welch),p(r.wp)]]),answer:'La diferencia observada no alcanza p < 0,05 en el caso Laura. No demuestra que sean iguales: hay incertidumbre.',term:'Welch desarrolló una variante de la t que permite varianzas desiguales. Contrasta medias independientes.',challenge:'Con el mismo procedimiento en el caso Nuevo, escribe t de Welch.',value:r=>r.welch,ref:'https://docs.jamovi.org/analyses/jg_21_t-test-independent.html'},
 pruebas:{tool:'jamovi',ask:'¿Cambia la respuesta si en vez de comparar medias, comparamos rangos de las notas de A y B?',steps:[...jbase,tt(),indep(),assign('Asigna nota_post y grupo.','Dependent Variables + Grouping Variable','Variables pertinentes','Paired Variables','Variables pareadas','No hay emparejamiento entre grupos A y B.'),step('Selecciona un análisis por rangos.','Mann-Whitney U','U de Mann-Whitney','Welch’s','t de Welch','Welch compara medias; Mann-Whitney contrasta distribuciones por rangos.')],out:r=>table(['U','p','t Welch','p de Welch'],[[f(r.u),p(r.up),f(r.welch),p(r.wp)]]),answer:'U y Welch no son la misma hipótesis. En estos datos ambos dan p mayor a 0,05; no significa igualdad probada.',term:'Mann y Whitney dieron nombre a U; usa los rangos combinados. Las pruebas por rangos no se llaman pruebas de medias.',challenge:'Repite Mann-Whitney en el caso Nuevo y escribe U (grupo A primero; si el programa muestra el otro orden, usa el complementario).',value:r=>r.u,alt:r=>r.nA*r.nB-r.u,ref:'https://docs.jamovi.org/spss2jamovi/s2j_nonParametric.html'},
 cuantitativo:{tool:'jamovi',ask:'Laura quiere responder al objetivo: describir tiempo de estudio y estimar su asociación con las notas.',steps:[...jbase,ex(),desc(),assign('Resume primero el tiempo.','minutos_estudio → Variables','Minutos','grupo → Variables','Grupo','La pregunta pide minutos.'),...jbase.slice(1),corr(),cm(),assign('Selecciona los dos datos numéricos.','minutos_estudio + nota_post','Tiempo y nota','id + grupo','ID y grupo','No son las variables del objetivo.')],out:r=>summary(r)+correlation(r),answer:'Reporta n, mediana y dispersión; después r y p. La asociación positiva es débil y no prueba efecto causal.',term:'Análisis viene del griego análysis, descomponer. Describir antes de contrastar facilita identificar errores y patrones.',challenge:'En Nuevo, escribe el coeficiente de Pearson de minutos_estudio y nota_post.',value:r=>r.r,ref:'https://docs.jamovi.org/spss2jamovi/s2j_correlation.html'},
 factorial:{tool:'jamovi',ask:'¿Los seis ítems se agrupan en planificación y concentración? Usa dos muestras ficticias separadas.',steps:[step('Abre la primera mitad del caso Laura (120 observaciones).','Open → laura-afe.csv','Abrir datos AFE','Open → laura-afc.csv','Abrir datos AFC','Reserva la segunda mitad para comprobar el modelo.'),...jbase.slice(1),factor(),step('Primero explora la estructura.','Exploratory Factor Analysis','Análisis factorial exploratorio','Confirmatory Factor Analysis','Análisis factorial confirmatorio','Todavía no hemos formulado el modelo a contrastar.'),assign('Selecciona los seis ítems y configura dos factores, Principal axis y Varimax.','plan1–plan3 + foco1–foco3','Seis ítems; dos factores','id + grupo','Identificadores','Los factores se construyen con ítems, no con códigos de participante.'),step('Abre la mitad independiente.','Open → laura-afc.csv','Abrir datos AFC','Open → laura-afe.csv','Reusar datos AFE','Usar los mismos datos favorece un ajuste optimista.'),...jbase.slice(1),factor(),step('Contrasta el modelo de dos dimensiones.','Confirmatory Factor Analysis','Análisis factorial confirmatorio','Exploratory Factor Analysis','Análisis factorial exploratorio','Ahora verificamos una estructura definida a priori.'),assign('Define dos factores correlacionados, cada uno con sus propios tres ítems.','Factor 1: plan1–plan3; Factor 2: foco1–foco3','Modelo de dos factores','Factor 1: todos los ítems','Un factor','Esa especificación contrasta un modelo diferente.')],out:factorTable,answer:'El AFE muestra dos bloques de cargas. En el AFC, CFI '+f(A.cfa.cfi)+' y RMSEA '+f(A.cfa.rmsea)+': evidencia mixta, no validación absoluta. Son ítems ordinales tratados aquí como aproximación continua; para un estudio real considera estimación ordinal.',term:'Factor, del latín factor, aquello que produce o hace. AFE descubre agrupaciones; AFC contrasta una estructura prevista.',challenge:'Abre nuevo-afc.csv, repite el modelo y escribe el CFI (ML, aproximación continua).',value:r=>r.cfa.cfi,ref:'https://docs.jamovi.org/jmv/jmv_efa.html',extra:'Los resultados se calculan con ejes principales + Varimax en Python y AFC de máxima verosimilitud sobre covarianzas; pueden diferir ligeramente del software por algoritmo y convenciones.'}
};
const tagSteps=[step('Crea un proyecto sin información identificable.','Create a project','Crear proyecto','Manage Collaborators','Gestionar colaboradores','Primero debes tener un proyecto.'),step('Busca el espacio de documentos.','Documents','Documentos','Highlights','Fragmentos resaltados','Highlights organiza lo codificado; aún no has importado.'),step('Carga entrevistas-laura.txt.','Add a document → Import','Agregar documento e importar','Create a tag','Crear etiqueta','Primero incorpora el texto.'),step('Marca el fragmento de E02: «El viaje me deja poco tiempo para repasar».','new highlight','Nuevo resaltado','Export this view','Exportar vista','Aún falta seleccionar y etiquetar la cita.'),step('Crea una etiqueta que represente la idea.','Create a tag → Tiempo','Crear etiqueta Tiempo','Create a tag → Calificación','Crear etiqueta Calificación','La frase habla de falta de tiempo, no de una nota.'),step('Guarda el fragmento con su código.','Save & Close','Guardar y cerrar','Delete','Eliminar','Eliminar borraría la etiqueta o el fragmento.'),step('Recupera las citas de la etiqueta Tiempo.','Highlights → Tiempo','Resaltados: Tiempo','Documents','Documentos','Documentos muestra el texto completo; Highlights agrupa citas.')];
const sheetSteps=[step('Importa el CSV de Laura.','File → Import','Archivo → Importar','Insert → Chart','Insertar gráfico','Primero necesitas los datos en celdas.'),step('Selecciona la tabla completa, con los encabezados.','Insert → Pivot table','Insertar tabla dinámica','Format','Formato','Formato cambia el aspecto, no resume datos.'),step('Agrupa las filas por A/B.','Rows → Add → grupo','Filas → Agregar → grupo','Columns → Add → id','Columnas → ID','No necesitamos una columna para cada estudiante.'),step('Resume las notas finales.','Values → Add → nota_post → AVERAGE','Valores → Agregar → Promedio','Values → SUM','Valores → Suma','Sumar calificaciones no representa el promedio.'),step('Abre una hoja de matriz y agrega testimonios por identificador.','Insert → Sheet','Insertar hoja','Delete sheet','Eliminar hoja','Crea una hoja para cruzar evidencia sin borrar el origen.')];
specs.etica={tool:'taguette',ask:'Laura tiene entrevistas y diarios ficticios. ¿Cómo conserva el sentido de lo que dicen sin revelar identidades?',steps:tagSteps,out:()=>table(['ID','Fragmento','Código'],quoteRows.slice(0,2)),answer:'Usa identificadores sin nombres, conserva la cita junto al código y limita el acceso. El código Tiempo describe E02 sin cambiar su sentido.',term:'Codificar viene de código, conjunto de signos. Una etiqueta organiza fragmentos que expresan una misma idea.',challenge:'En entrevistas-nuevo.txt, lee N02: «El ruido me hace perder el hilo». ¿Qué etiqueta usarías?',choices:['Concentración','Calificaciones','Identidad'],correct:0,ref:docs.taguette.doc};
specs.cuali={tool:'taguette',ask:'¿Qué obstáculos y estrategias aparecen en las entrevistas de Laura?',steps:[...tagSteps,step('Selecciona una segunda frase y añade un código distinto.','new highlight → Planificación','Resaltar y etiquetar Planificación','Export this view','Exportar antes de etiquetar','Primero añade el fragmento al código.'),step('Exporta las citas recuperadas para compararlas.','Export this view','Exportar esta vista','Delete','Eliminar','Eliminar pierde evidencia.')],out:()=>table(['ID','Cita','Código'],quoteRows),answer:'Hay estrategias (planificación y concentración) y obstáculos (tiempo y distracciones). E03 y E06 matizan el patrón. Los códigos son una propuesta, no la única interpretación.',term:'Triangular viene de triángulo: mirar un fenómeno desde más de una perspectiva. Codificar no equivale por sí solo a triangular.',challenge:'En Nuevo, lee N03. ¿Qué dos códigos corresponden mejor?',choices:['Planificación e interrupciones','Notas y edad','Solo transporte'],correct:0,ref:docs.taguette.doc};
specs.mixtos={tool:'sheets',ask:'¿Los números de Laura y lo que dicen los estudiantes cuentan la misma historia?',steps:sheetSteps,out:matrix,answer:'Los datos muestran un pequeño cambio de nota; los relatos revelan obstáculos. Integrar no es forzar concordancia, sino explicar coincidencias y tensiones.',term:'Mixto viene de mixtus, mezclado. Una matriz conjunta o joint display coloca evidencia cuantitativa y cualitativa lado a lado.',challenge:'Calcula el promedio de nota_post del grupo A en caso-nuevo.csv.',value:r=>r.meanA,ref:docs.sheets.doc};
specs.triangula={...specs.mixtos,ask:'Laura quiere contrastar entrevistas y calificaciones por ID sin confundir frecuencias de mención con porcentajes representativos.',answer:'E03 dice que planifica pero se distrae; E06 informa una barrera de transporte. Los testimonios sirven para matizar el promedio; no representan a los 240 por sí solos.',challenge:'En Nuevo, calcula el promedio de nota_post del grupo B.',value:r=>r.meanB};
specs.resultados={...specs.mixtos,ask:'Laura necesita escribir una conclusión que incluya números y testimonios, sin afirmar un efecto causal.',answer:'Reporta descriptivos y cambio observado, luego explica los relatos como evidencia complementaria y reconoce la falta de diseño causal. No conviertas las citas en causalidad.',challenge:'Calcula la diferencia media post − pre de Nuevo; añade en tu cuaderno un testimonio que ayude a interpretarla.',value:r=>r.diff};
const maps={
'Variables e hipótesis':['variables'],'Población y muestra':['muestra'],'Validar, adaptar y traducir instrumentos':['validar'],'Construir tu propio instrumento':['construir'],'Describir datos: centro y dispersión':['descriptivos'],'La campana de Gauss y la normalidad':['normalidad'],'Estadística inferencial':['inferencia'],'¿Qué prueba estadística uso?':['elegir'],'Cada prueba, paso a paso':['pruebas'],'Análisis cuantitativo de principio a fin':['cuantitativo'],'Análisis factorial exploratorio y confirmatorio':['factorial'],'Técnicas, instrumentos y ética':['etica'],'Análisis cualitativo y triangulación':['cuali','triangula'],'Métodos mixtos a fondo':['mixtos'],'Resultados, discusión y conclusiones':['resultados'],'El proyecto SICADI paso a paso':['choose'],'Evaluación final':['choose']};
const label=tool=>tool==='jamovi'?'Hazlo en jamovi':tool==='taguette'?'Hazlo en Taguette':'Cruza los datos';
const css='.ip{font:inherit;line-height:1.45;min-width:0}.ip h3{font-size:1.15rem;margin:4px 0 8px}.ip p{margin:5px 0 10px}.ip .ip-nav,.ip .ip-top{display:flex;align-items:center;gap:8px;justify-content:space-between;flex-wrap:wrap}.ip button{white-space:normal;word-break:normal}.ip .ip-screen{border:1px solid var(--line,#ccc);border-radius:12px;overflow:hidden;margin:8px 0}.ip-toolbar{padding:8px;background:var(--lavbg,#eee);font-weight:700;display:flex;gap:8px;flex-wrap:wrap}.ip-body{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:10px;padding:10px}.ip-actions{display:grid;gap:8px;align-content:start}.ip-actions .btn{text-align:left;justify-content:flex-start;min-width:0;min-height:40px}.ip small{display:block;line-height:1.3;font-size:.8rem}.ip-preview{font-size:.86rem;background:var(--panel,#f7f7f7);border-radius:8px;padding:8px;min-width:0;overflow:auto}.ip-table{max-width:100%;overflow:auto;margin:6px 0}.ip table{width:100%;font-size:.84rem;border-collapse:collapse}.ip th,.ip td{padding:5px 7px;border-bottom:1px solid var(--line,#ccc);text-align:left}.ip-feedback{padding:8px;border-radius:8px;background:var(--panel,#eee);margin:6px 0;white-space:pre-line}.ip input,.ip textarea{max-width:100%;padding:8px;border:1px solid var(--line,#ccc);border-radius:8px;background:var(--card,#fff);color:inherit}.ip label{display:block}.ip-links{display:flex;gap:10px;flex-wrap:wrap}.ip-note{font-size:.83rem;color:var(--soft,#555)}.ip .ip-next{margin-left:auto}.ip .ip-nav{margin-top:9px}.ip summary{cursor:pointer}.ip-dialog{max-width:92vw;max-height:80dvh;overflow:auto;border:1px solid var(--line,#ddd);border-radius:12px;padding:12px;background:var(--card,#fff);color:var(--ink,#222)}.ip-dialog::backdrop{background:#18203388}@media(max-width:650px){.ip-body{grid-template-columns:1fr;padding:8px}.ip-preview{max-height:110px}.ip-table{max-height:150px}.ip .ip-nav{gap:4px}.ip .ip-nav button{padding:6px 9px}.ip h3{font-size:1rem}}';
const dataLinks=(tool,kind='laura',key='')=>'<div class="ip-links">'+file('caso-'+kind+'.csv','CSV · '+kind)+(tool!=='jamovi'?file('entrevistas-'+kind+'.txt','Entrevistas y diario ficticios'):'')+(tool==='sheets'?file('matriz-'+kind+'.csv','Matriz editable (CSV)'):'')+(key==='factorial'?file(kind+'-afe.csv','Muestra AFE')+file(kind+'-afc.csv','Muestra AFC'):'')+'</div>';
const preview=tool=>tool==='jamovi'?table(['ID','grupo','minutos_estudio','nota_post'],[['E01','A',15,3.1],['E02','B',20,3.3],['E03','A',20,3.5]]):tool==='taguette'?'<b>entrevistas-laura.txt</b><p>E02 — El viaje me deja poco tiempo para repasar.</p><p>E03 — Hago un horario, pero el celular me distrae.</p>':table(['A · ID','B · grupo','F · nota_post'],[['E01','A',3.1],['E02','B',3.3]]);
function run(el,key,speak,topic){
 if(key==='choose'){el.innerHTML='<div class="ip"><h3>¿Qué herramienta necesita Laura?</h3><p>El proyecto tiene cantidades, entrevistas y una pregunta que exige unir ambas. Escoge una ruta para practicar. Caso de ejemplo SICADI: estos datos son ejemplos independientes para practicar, no hallazgos de investigación.</p><div class="ip-actions"><button class="btn" data-k="cuantitativo">jamovi · analizar números</button><button class="btn" data-k="cuali">Taguette · interpretar testimonios</button><button class="btn" data-k="mixtos">Sheets · cruzar evidencias</button></div></div>';el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>run(el,b.dataset.k,speak,topic));return}
 const spec=specs[key],tool=docs[spec.tool],k='inv3-practice:'+topic+':'+key;
 let i=0;try{i=Number(localStorage.getItem(k))||0}catch{}
 const screens=[{h:'Conoce '+tool.label,body:'<p>'+esc(tool.desc)+'</p><div class="ip-screen"><div class="ip-toolbar">'+esc(tool.label)+' · pantalla didáctica</div><div class="ip-body"><div class="ip-preview">Menús<br>Opciones y herramientas</div><div class="ip-preview">'+preview(spec.tool)+'</div></div></div><div class="ip-links">'+link(tool.download,'Abrir o descargar')+link(tool.doc,'Guía oficial')+'</div>'},{h:'La pregunta de Laura',body:'<p>'+esc(spec.ask)+'</p><p class="ip-note">Datos inventados: 240 estudiantes ficticios (los primeros 12 son los del tutorial original). Los textos son testimonios simulados; no son datos de investigación reales.</p>'+dataLinks(spec.tool,'laura',key)+'<details><summary>Diccionario de variables</summary><p>id: identificador; grupo: A/B; minutos_estudio y minutos_traslado: minutos; nota_pre/post: escala 1–5; plan1–3: planificación; foco1–3: concentración, ítems 1–5; fase: división AFE/AFC; entrevista: cita ficticia vinculada al ID.</p></details>'},...spec.steps.map((z,j)=>({h:'Paso '+(j+1),step:z})),{h:'Lee el resultado',body:spec.out(A)+(spec.extra?'<details><summary>Quiero saber más</summary><p>'+esc(spec.extra)+'</p></details>':'')},{h:'Responde a Laura',reply:true},{h:'¿Cómo se llama lo que hiciste?',body:'<p>'+esc(spec.term)+'</p>'+link(spec.ref,'Documentación de la operación')},{h:'Ahora tú: un caso nuevo',challenge:true},{h:'Práctica terminada',body:'<p>Completaste el recorrido. Guarda una conclusión propia y compárala con la solución.</p><p>'+esc(spec.answer)+'</p>'+file('calculos-practicas.py','Código Python de verificación')+' · '+file('resultados-practicas.json','Resultados calculados')}];
 i=Math.max(0,Math.min(screens.length-1,i));const persist=()=>{try{localStorage.setItem(k,String(i))}catch{}};
 function draw(){persist();const s=screens[i];el.innerHTML='<div class="ip"><div class="ip-top"><small>'+esc(tool.label)+' · simulación educativa</small><button class="btn" data-sound>Escuchar</button></div><h3>'+esc(s.h)+'</h3><div data-body></div><div class="ip-feedback" role="status" aria-live="polite" hidden></div><div class="ip-nav"><button class="btn" data-prev '+(i===0?'disabled':'')+'>Anterior</button><small>'+(i+1)+' / '+screens.length+'</small><button class="btn pri ip-next" data-next '+(s.step||s.reply||s.challenge?'hidden':'')+'>'+(i===screens.length-1?'Repetir':'Siguiente')+'</button></div></div>';const root=el.firstElementChild,body=root.querySelector('[data-body]'),feedback=root.querySelector('.ip-feedback');const msg=t=>{feedback.hidden=false;feedback.textContent=t};const next=()=>{i=i===screens.length-1?0:i+1;draw()};root.querySelector('[data-prev]').onclick=()=>{i--;draw()};root.querySelector('[data-next]').onclick=next;
 if(s.body)body.innerHTML=s.body;
 if(s.step){const z=s.step,options=[{en:z.ok,es:z.es,ok:true},{en:z.bad,es:z.bades,ok:false}];if(i%2)options.reverse();body.innerHTML='<p>'+esc(z.q)+'</p><div class="ip-screen"><div class="ip-toolbar">'+esc(tool.label)+' · menú de práctica</div><div class="ip-body"><div class="ip-actions">'+options.map((o,n)=>'<button class="btn" data-opt="'+n+'">'+esc(o.en)+'<small>'+esc(o.es)+'</small></button>').join('')+'</div><div class="ip-preview">'+preview(spec.tool)+'</div></div></div>';body.querySelectorAll('[data-opt]').forEach(b=>b.onclick=()=>{const o=options[+b.dataset.opt];if(o.ok){msg('Correcto. '+o.es+'.');root.querySelector('[data-next]').hidden=false;b.disabled=true;body.querySelectorAll('[data-opt]').forEach(x=>x.disabled=true)}else{msg('Ese camino no responde a esta pregunta. '+z.why+' Pista: '+z.q);b.disabled=true}})}
 if(s.reply){body.innerHTML='<label>Escribe una respuesta para Laura con el resultado que viste.</label><textarea rows="3" data-reply placeholder="Encontré que…"></textarea><div><button class="btn" data-check>Comparar mi respuesta</button></div>';body.querySelector('[data-check]').onclick=()=>{if(!body.querySelector('[data-reply]').value.trim())return msg('Escribe primero una frase propia.');msg('Respuesta orientativa: '+spec.answer);root.querySelector('[data-next]').hidden=false}}
 if(s.challenge){body.innerHTML='<p>Nuevo caso: Nico investiga hábitos para completar tareas. Los datos también son inventados. '+esc(spec.challenge)+'</p>'+dataLinks(spec.tool,'nuevo',key)+(spec.choices?'<div class="ip-actions">'+spec.choices.map((o,j)=>'<button class="btn" data-c="'+j+'">'+esc(o)+'</button>').join('')+'</div>':'<form><label for="ip-answer">Tu resultado</label><input id="ip-answer" inputmode="decimal" autocomplete="off" placeholder="Número"><button class="btn" type="submit">Comprobar</button></form>');
 const done=()=>{msg('Correcto. Puedes pasar al cierre.');root.querySelector('[data-next]').hidden=false};
 if(spec.choices)body.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>+b.dataset.c===spec.correct?done():msg('Todavía no. Vuelve al fragmento y elige el código que describe lo que expresa, no una suposición.'));
 else body.querySelector('form').onsubmit=e=>{e.preventDefault();const raw=body.querySelector('input').value.trim(),x=Number(raw.replace(',','.'));if(!raw||!Number.isFinite(x))return msg('Escribe un número.');const target=spec.value(B);const tol=Math.abs(target)>100?0.6:.015;if(Math.abs(x-target)<=tol||spec.alt&&Math.abs(x-spec.alt(B))<=tol)done();else msg('El resultado no coincide con el cálculo. Revisa las variables y repite la operación; puedes usar coma decimal.')}}
 root.querySelector('[data-sound]').onclick=()=>speak(s.h+'. '+body.textContent);
 }
 draw();
}
window.InvestigPracticas={maps,specs,add(M,W,speak){if(!document.getElementById('ip-style')){const st=document.createElement('style');st.id='ip-style';st.textContent=css;document.head.append(st)}for(const [title,keys] of Object.entries(maps)){const m=M.find(x=>x.t===title&&(x.mode||'x')==='x');if(!m)throw Error('Práctica sin tema: '+title);for(const key of keys){const id='ip_'+key+'_'+M.indexOf(m);m.s.push({h:key==='choose'?'Escoge la herramienta de análisis':label(specs[key].tool)+(key==='descriptivos'?' · caso integrado':''),w:id});W[id]=el=>run(el,key,speak,title)}}}};
})();


/* Tema complementario: herramientas estadísticas gratuitas. Se añade al final
   para conservar índices, enlaces y avance de los temas existentes. */
(function(){
'use strict';
const api=window.InvestigPracticas, original=api.add;
const title='Herramientas gratuitas para el análisis estadístico';
const url=(href,label)=>'<a href="'+href+'" target="_blank" rel="noopener noreferrer">'+label+'</a>';
const data='<a href="./jamovi-datos-practica.csv" download>Descargar datos ficticios de Laura (CSV)</a>';
const exercise=(task,answer)=>'<p><b>Práctica:</b> '+task+'</p><details><summary>Comprobar solución</summary><p>'+answer+'</p></details>';
const steps=items=>'<ol>'+items.map(x=>'<li>'+x+'</li>').join('')+'</ol>';
const result='n = 12; media = 31,67 minutos; mediana = 30 minutos; desviación estándar muestral = 13,54 minutos.';
const question=(q,ops,ok,pista,por,s)=>({q,ops,ok,pista,por,s});
api.add=function(M,W,speak){
 original.call(this,M,W,speak);
 if(M.some(m=>m.t===title))return;
 const route=(name,label)=>{const i=M.findIndex(m=>m.t===name&&(m.mode||'x')==='x');return i>=0?'<a href="#t'+i+'/pres">'+label+'</a>':''};
 const slides=[
 {h:'Escoge el programa según tu objetivo',b:'<p>Las ediciones gratuitas de escritorio permiten realizar análisis sin comprar una licencia. G*Power sirve sobre todo para planear la muestra, no para analizar la base de datos. R es un lenguaje y RStudio es el entorno de trabajo.</p><div style="overflow-x:auto"><table><thead><tr><th>Herramienta</th><th>Cuándo usarla</th><th>Nivel inicial</th></tr></thead><tbody><tr><td>jamovi</td><td>Descriptivos, pruebas de hipótesis, fiabilidad y análisis factorial con menús</td><td>Básico</td></tr><tr><td>JASP</td><td>Análisis clásicos y bayesianos, tablas para publicaciones</td><td>Básico</td></tr><tr><td>G*Power</td><td>Potencia y tamaño muestral para pruebas estadísticas</td><td>Intermedio</td></tr><tr><td>R + RStudio</td><td>Programación, análisis reproducible, gráficos y modelos avanzados</td><td>Intermedio–avanzado</td></tr><tr><td>GNU PSPP</td><td>Datos SPSS (.sav), descriptivos y pruebas frecuentes</td><td>Básico–intermedio</td></tr></tbody></table></div><p>Para comenzar: descarga la base común de práctica. Encontrarás 12 estudiantes ficticios, no participantes reales.</p>'+data},
 {h:'jamovi · Análisis sin programación',b:'<p>Alternativa gratuita y de código abierto que combina una hoja de datos con menús para realizar análisis. La aplicación de escritorio es gratuita; los servicios en la nube tienen opciones adicionales.</p><p>'+url('https://www.jamovi.org/download.html','Descarga oficial')+' · '+url('https://docs.jamovi.org/jmv/jmv_descriptives.html','Documentación de descriptivos')+'</p>'+steps(['Instala jamovi Desktop para tu equipo.','Abre el CSV de práctica con el menú Archivo → Abrir.','Verifica que minutos_estudio sea una variable continua.','En Analyses → Exploration → Descriptives, selecciona minutos_estudio. Marca media, mediana, desviación estándar e histograma.','Guarda el proyecto .omv para conservar los datos y las decisiones del análisis.'])+exercise('Calcula los descriptivos de minutos_estudio. ¿Coinciden media y mediana?',result+' Son cercanas, pero no iguales; el valor máximo de 65 eleva la media. No basta para diagnosticar normalidad.')+'<p>Continúa con '+route('Conoce jamovi desde cero','el recorrido interactivo de jamovi')+'.</p>'},
 {h:'JASP · Resultados para informes científicos',b:'<p>Software libre con análisis frecuentistas y bayesianos; permite copiar tablas y gráficos a Word en formato APA. Debes revisar la interpretación y los criterios APA aplicables.</p><p>'+url('https://jasp-stats.org/download/','Descarga oficial')+' · '+url('https://jasp-stats.org/getting-started/','Guía de inicio')+'</p>'+steps(['Instala JASP y abre el mismo CSV desde File → Open.','Revisa que minutos_estudio sea de tipo Scale.','Selecciona Descriptives y pasa minutos_estudio al cuadro de variables. Activa media, mediana y desviación estándar.','Copia la tabla a Word y añade título, unidades y nota cuando corresponda. Guarda también el archivo .jasp.'])+exercise('Compara los descriptivos con jamovi y escribe una frase para los resultados.',result+' En los 12 registros ficticios, los estudiantes dedicaron en promedio 31,67 minutos al estudio.')},
 {h:'G*Power · ¿Cuántos participantes necesito?',b:'<p>Programa gratuito para calcular potencia estadística y tamaño muestral según la prueba, el efecto esperado, alfa y potencia. No reemplaza el diseño de muestreo ni garantiza representatividad.</p><p>'+url('https://www.psychologie.hhu.de/arbeitsgruppen/allgemeine-psychologie-und-arbeitspsychologie/gpower','Descarga oficial y manual universitario')+'</p>'+steps(['Instala G*Power para Windows o macOS.','En Test family, selecciona t tests.','En Statistical test, elige Means: Difference between two independent means (two groups).','En Type of power analysis, elige A priori; selecciona Two tails.','Ingresa d = 0.50, α = 0.05, potencia = 0.80 y Allocation ratio N2/N1 = 1. Pulsa Calculate.'])+exercise('Planeas comparar dos grupos independientes. ¿Qué tamaño mínimo devuelve G*Power con esos supuestos?','128 participantes analizables: 64 por grupo. Es un ejemplo ilustrativo; justifica el efecto con estudios previos y ajusta por pérdidas y por diseño cuando corresponda.')+'<p>Repasa '+route('Población y muestra','el tema de población y muestra')+' para conocer la diferencia entre potencia y muestreo.</p>'},
 {h:'R y RStudio · Análisis reproducible',b:'<p>R es un lenguaje gratuito de análisis estadístico. RStudio Desktop es un entorno de desarrollo con edición gratuita; permite guardar scripts y reproducir exactamente los cálculos.</p><p>'+url('https://www.r-project.org/','Instalar R primero')+' · '+url('https://posit.co/download/rstudio-desktop/','Instalar RStudio Desktop después')+' · '+url('https://docs.posit.co/ide/user/download.html','Guía oficial de instalación')+'</p>'+steps(['Descarga el CSV y guárdalo en una carpeta de trabajo.','Abre RStudio y crea un R Script.','Ejecuta el siguiente código; el selector de archivos permite elegir el CSV sin escribir su ruta.'])+'<pre style="overflow-x:auto;white-space:pre-wrap"><code>datos &lt;- read.csv(file.choose())\nx &lt;- datos$minutos_estudio\nlength(x)\nmean(x, na.rm = TRUE)\nmedian(x, na.rm = TRUE)\nsd(x, na.rm = TRUE)\nhist(x, xlab = "Minutos", main = "Tiempo de estudio")</code></pre>'+exercise('Ejecuta el script y reproduce el histograma. ¿Qué aporta guardar el código?',result+' El script documenta los cálculos y permite repetirlos con la misma base o una actualización.')},
 {h:'GNU PSPP · Trabajar con archivos SPSS',b:'<p>PSPP es una alternativa libre a SPSS que admite archivos de datos .sav y análisis habituales, aunque no todos los procedimientos, comandos o formatos de salida de SPSS.</p><p>'+url('https://www.gnu.org/software/pspp/get.html','Opciones de instalación del proyecto GNU')+' · '+url('https://www.gnu.org/software/pspp/manual/','Manual oficial')+'</p>'+steps(['Instala PSPP usando las opciones indicadas para tu sistema.','Si tienes un archivo .sav, ábrelo desde Archivo → Abrir; para esta práctica importa el CSV mediante Archivo → Importar datos.','Comprueba el separador de columnas, los nombres de variables, los tipos y los valores perdidos.','En Analyze → Descriptive Statistics → Descriptives, selecciona minutos_estudio y solicita media y desviación estándar. Para mediana usa Frequencies.','Guarda una copia de trabajo y comprueba que las etiquetas y valores de los archivos importados se conservaron.'])+exercise('Importa el CSV y verifica que estén las seis columnas y los doce registros. Calcula la media y la desviación estándar.',result+' La compatibilidad con .sav no implica que todas las extensiones y salidas propietarias de SPSS sean compatibles.')},
 {h:'Reto integrador · Documenta tu análisis',b:'<p>Laura debe justificar su muestra, describir sus datos y presentar un resultado en un informe. Diseña una ruta que pueda revisar otro investigador.</p>'+exercise('Elige un programa para estimar la muestra, otro para analizar los datos y una forma de conservar el análisis. Justifica cada decisión.','Una ruta posible: G*Power antes de recolectar datos; jamovi o JASP para descriptivos y pruebas pertinentes; guardar el proyecto y el CSV original. R permite añadir un script reproducible. Reporta versión del programa, prueba aplicada, supuestos y criterios usados. No compartas datos identificables.')+'<p><b>Entrega:</b> una tabla de resultados, una frase de interpretación y los archivos necesarios para reproducir el análisis. Los menús pueden variar ligeramente según la versión o el idioma del programa.</p>'}
 ];
 const quiz=[
 question('¿Qué herramienta eliges para planear la muestra de una prueba t?',[['JASP','JASP analiza resultados; no es la opción de este ejercicio.'],['G*Power',''],['PSPP','PSPP está orientado al análisis de datos.']],1,'Antes de recoger los datos necesitas potencia.','G*Power calcula el tamaño necesario bajo los supuestos de la prueba.',3),
 question('¿Cuál es la diferencia entre R y RStudio?',[['RStudio es el lenguaje','R es el lenguaje estadístico.'],['Son dos licencias obligatorias de pago','Ambos tienen opciones gratuitas.'],['R es el lenguaje y RStudio el entorno de trabajo','']],2,'Uno ejecuta cálculos; el otro facilita programarlos.','R realiza los cálculos y RStudio facilita editar y ejecutar scripts.',4),
 question('Necesitas abrir un archivo de SPSS y no tienes licencia. ¿Qué opción es adecuada?',[['GNU PSPP',''],['G*Power','No está diseñado para analizar archivos .sav.'],['Solo es posible con SPSS','Hay alternativas que leen datos .sav.']],0,'Busca compatibilidad de archivos.','PSPP admite archivos .sav; verifica que preserve las variables y etiquetas.',5),
 question('¿Qué debes hacer con una tabla generada por JASP o jamovi?',[['Publicarla sin verificar','El software no determina si el análisis es correcto.'],['Revisar análisis, formato, supuestos e interpretación',''],['Eliminar datos hasta obtener significación','Eso distorsiona la investigación.']],1,'El investigador es responsable del resultado.','El programa facilita el análisis, pero la decisión metodológica debe justificarse.',6),
 question('¿Un cálculo de G*Power garantiza una muestra representativa?',[['Sí, siempre','La potencia no corrige los sesgos de selección.'],['Sí, si alfa es 0,05','Alfa no controla el sesgo muestral.'],['No; también importa el diseño de muestreo','']],2,'Distingue representatividad de potencia.','El cálculo aporta tamaño bajo supuestos definidos, pero no garantiza representatividad.',3)
 ];
 const index=M.length;
 M.push({lv:2,t:title,intro:'Elige herramientas gratuitas para planear la muestra, analizar los datos, presentar resultados y conservar un análisis reproducible. Practica con cinco opciones y una misma base ficticia.',s:slides,quiz});
 const current=M.find(m=>m.t==='Análisis cuantitativo de principio a fin'&&(m.mode||'x')==='x');
 const existing=current?.s.find(s=>s.h==='Programas para el análisis');
 if(existing)existing.b+='<p><a href="#t'+index+'/pres">Abrir el módulo de herramientas gratuitas: minitutoriales, ejercicios y enlaces oficiales.</a></p>';
};
})();


/* Alfabetización en prompts: adaptación didáctica, no taxonomía validada. */
(function(){
'use strict';
const api=window.InvestigPracticas, previous=api.add, heading='Niveles de complejidad del prompt y pensamiento crítico';
api.add=function(M,W,speak){
 previous.call(this,M,W,speak);
 const m=M.find(x=>x.t==='La IA como tutora, no como autora'&&(x.mode||'x')==='x');
 if(!m||m.s.some(s=>s.h===heading))return;
 const i=m.s.length;
 m.s.push({h:heading,b:`<p>Aprende a formular peticiones progresivamente más precisas y a evaluar la respuesta. Estos cinco niveles son una <b>adaptación didáctica</b> para el curso, no una clasificación científica estandarizada o validada. No es obligatorio utilizar siempre el nivel más complejo: elige según la tarea.</p>
 <div style="overflow-x:auto"><table><thead><tr><th>Nivel</th><th>Qué añade</th><th>Ejemplo con un artículo de investigación educativa</th></tr></thead><tbody>
 <tr><td>1. Funcionalista</td><td>Una tarea definida.</td><td>Resume este artículo.</td></tr>
 <tr><td>2. Descriptivo-operacional</td><td>Acciones o formato de salida.</td><td>Resume el artículo e identifica los cinco conceptos centrales en una lista.</td></tr>
 <tr><td>3. Situado</td><td>Propósito y contexto pertinente.</td><td>Resume el artículo para mi revisión sobre innovación educativa universitaria. Diferencia los hallazgos relevantes para docentes de los que se refieren a estudiantes.</td></tr>
 <tr><td>4. Analítico</td><td>Criterios de análisis y juicio crítico.</td><td>Examina el diseño, la muestra y los instrumentos del estudio. Identifica posibles sesgos y limitaciones; indica qué datos del texto sustentan cada observación.</td></tr>
 <tr><td>5. Experto</td><td>Criterios disciplinares, fuentes, restricciones y trazabilidad.</td><td>Revisa el reporte de esta revisión sistemática con los ítems pertinentes de PRISMA 2020. Distingue transparencia del reporte de riesgo de sesgo metodológico. Presenta ítem, evidencia textual, página y aspecto no reportado. No inventes información ni emitas un juicio definitivo sin evidencia.</td></tr>
 </tbody></table></div>
 <p><b>En todos los niveles:</b> contrasta la respuesta con fuentes originales, verifica citas y resultados, protege datos personales y corrige los errores. La extensión por sí misma no determina la calidad del prompt.</p>
 <details><summary>Fuentes académicas y alcance</summary><ul><li>UNESCO (2023). <a href="https://unesdoc.unesco.org/ark:/48223/pf0000386693" target="_blank" rel="noopener">Guidance for generative AI in education and research</a>, especialmente la sección 1.3 sobre formulación de prompts.</li><li><a href="https://doi.org/10.3389/feduc.2024.1366434" target="_blank" rel="noopener">Prompt engineering as a new 21st century skill</a> (2024). Fundamenta el contexto, las restricciones y la evaluación de resultados.</li><li><a href="https://arxiv.org/abs/2406.06608" target="_blank" rel="noopener">The Prompt Report: A Systematic Survey of Prompting Techniques</a> (2024). Clasifica técnicas de prompting, no los cinco niveles de esta actividad.</li></ul><p>Estas fuentes sustentan principios de ingeniería de prompts y alfabetización en IA; no validan la escala propuesta.</p></details>`},
 {h:'Taller · Transforma un prompt básico en uno crítico',b:`<p><b>Caso ficticio:</b> Un equipo encuestó a 48 estudiantes voluntarios de una sola universidad. El 75 % declaró que usaba IA semanalmente. No se aplicó pretest ni se midió el aprendizaje. El informe afirma que la IA mejora el rendimiento académico.</p>
 <ol><li>Escribe tres versiones de un prompt sobre el caso: funcionalista, situado y analítico.</li><li>Identifica qué información necesita la IA para responder sin inventar.</li><li>Compara las respuestas posibles y verifica cada conclusión usando el caso. ¿Se puede afirmar causalidad o generalizar?</li></ol>
 <details><summary>Solución orientativa y criterios de verificación</summary><p><b>Funcionalista:</b> Resume el caso.</p><p><b>Situado:</b> Resume el caso para una investigación universitaria sobre adopción de IA, señalando población observada, método de selección y resultado reportado.</p><p><b>Analítico:</b> Evalúa si la afirmación sobre rendimiento está sustentada. Separa evidencia, limitaciones y conclusiones. No inventes datos y señala cómo mejorarías el diseño.</p><p><b>Verificación humana:</b> El 75 % expresa una frecuencia de uso declarada, no una mejora de aprendizaje. La muestra voluntaria de una universidad no garantiza representatividad. Sin mediciones del rendimiento ni un diseño causal adecuado, no se puede atribuir una mejora a la IA.</p><p><b>Autoevaluación:</b> ¿La tarea es clara? ¿Incluye contexto pertinente? ¿Define criterios y formato? ¿Exige evidencia verificable? ¿Reconoce datos faltantes y límites?</p></details>
 <p>Repite el ejercicio con un artículo propio de acceso autorizado. No subas información identificable de los participantes.</p>`});
 m.quiz.push(
 {q:'¿Qué diferencia un prompt situado de uno analítico en esta adaptación?',ops:[['El situado aporta contexto; el analítico añade criterios de juicio y evidencia',''],['El analítico siempre tiene más palabras','La complejidad no depende solo de la extensión.'],['Ambos garantizan que la respuesta es correcta','Los resultados se deben verificar en todos los niveles.']],ok:0,pista:'Distingue contextualizar de evaluar.',por:'El contexto orienta la respuesta; los criterios permiten cuestionar y valorar la evidencia.',s:i},
 {q:'En el caso de los 48 estudiantes, la IA afirma que el uso semanal aumenta las notas. ¿Cómo actúas?',ops:[['Acepto el resultado porque la IA analizó los datos','No se midieron las notas ni el aprendizaje.'],['Verifico el texto y rechazo la inferencia causal no sustentada',''],['Pido una respuesta más extensa para que sea cierta','La extensión no produce evidencia faltante.']],ok:1,pista:'¿Qué observaron realmente?',por:'El dato reportado es uso semanal autodeclarado, no un efecto sobre el rendimiento.',s:i+1},
 {q:'¿Cómo se debe presentar la escala de cinco niveles en un trabajo académico?',ops:[['Como una taxonomía científicamente validada','No se ha comprobado esa validación.'],['Como una clasificación obligatoria de UNESCO','UNESCO no establece estos cinco niveles.'],['Como adaptación didáctica con fuentes que sustentan sus principios','']],ok:2,pista:'Diferencia fundamento conceptual y validación empírica.',por:'Las fuentes respaldan la alfabetización en prompts, no la validez de esta escala específica.',s:i});
};
})();


/* Métodos complementarios: Delphi y simulación computacional.
   Todos los datos de los ejercicios son sintéticos y explícitamente didácticos. */
(function(){
'use strict';
const api=window.InvestigPracticas,previous=api.add;
const delphi='Método Delphi: consenso de expertos',simulation='Simulación computacional: modelos y escenarios';
const q=(question,ops,ok,pista,por,s)=>({q:question,ops,ok,pista,por,s});
const refsD='<details><summary>Referencias científicas</summary><p>Dalkey, N., &amp; Helmer, O. (1963). An Experimental Application of the Delphi Method to the Use of Experts. <i>Management Science, 9</i>(3), 458–467. <a href="https://doi.org/10.1287/mnsc.9.3.458" target="_blank" rel="noopener">DOI</a>.</p><p>Diamond, I. R., et al. (2014). Defining consensus: A systematic review recommends methodologic criteria for reporting of Delphi studies. <i>Journal of Clinical Epidemiology, 67</i>(4), 401–409. <a href="https://doi.org/10.1016/j.jclinepi.2013.12.002" target="_blank" rel="noopener">DOI</a>.</p><p>RAND: <a href="https://www.rand.org/content/dam/rand/pubs/tools/TLA3000/TLA3082-1/RAND_TLA3082-1.pdf" target="_blank" rel="noopener">Delphi method manual</a>.</p></details>';
const refsS='<details><summary>Referencias científicas</summary><p>Metropolis, N., &amp; Ulam, S. (1949). The Monte Carlo Method. <i>Journal of the American Statistical Association, 44</i>(247), 335–341. <a href="https://doi.org/10.1080/01621459.1949.10483310" target="_blank" rel="noopener">DOI</a>. Referente histórico de una familia de simulaciones, no origen único de toda simulación computacional.</p><p>Sargent, R. G. (2013). Verification and validation of simulation models. <i>Journal of Simulation, 7</i>, 12–24. <a href="https://doi.org/10.1057/jos.2012.20" target="_blank" rel="noopener">DOI</a>.</p><p>NIST (2026). <a href="https://doi.org/10.6028/NIST.AMS.100-85" target="_blank" rel="noopener">On Methods of Uncertainty Quantification in Computational Modeling and Simulation</a>.</p></details>';
const delphiData=[{name:'Claridad de las instrucciones',early:6,late:8},{name:'Personalización de las actividades',early:5,late:6},{name:'Protección de datos',early:8,late:9}];
const agreement=(yes,total)=>100*yes/total;
function delphiWidget(el){
 let round=0,threshold=75;
 function draw(){
  const rows=delphiData.map(d=>{const n=round===2?d.early:d.late,pct=agreement(n,10);return '<tr><td>'+d.name+'</td><td>'+n+'/10</td><td>'+pct+' %</td><td>'+((pct>=threshold)?'Alcanza el criterio':'No alcanza el criterio')+'</td></tr>'}).join('');
  const intro='<p><b>Simulación didáctica:</b> 10 personas expertas ficticias evalúan criterios de una guía educativa. No son opiniones de expertos reales. Se usan respuestas predeterminadas para aprender el procedimiento.</p>';
  const body=round===0?'<h3>Define el protocolo</h3><p>Antes de conocer las respuestas, fija el acuerdo mínimo. Escala 1–5: cuentan como acuerdo las puntuaciones 4 o 5; denominador: respuestas válidas. En este ejemplo no hay abandonos.</p><label>Umbral de consenso <select data-threshold><option value="70">70 %</option><option value="75" selected>75 %</option><option value="80">80 %</option><option value="90">90 %</option></select></label><p>El 75 % es una opción ilustrativa, no una regla universal.</p>':round===1?'<h3>Ronda 1 · Explora</h3><p>Los 10 expertos ficticios responden individualmente una pregunta abierta: ¿qué condiciones son importantes para diseñar la guía?</p><ul><li>Claridad de las instrucciones.</li><li>Personalización de las actividades.</li><li>Protección de datos.</li></ul><p>Se agrupan respuestas sin identificar a quien las formuló; se construye el cuestionario de valoración.</p>':'<h3>Ronda '+round+' · '+(round===2?'Valora y retroalimenta':'Revalora y concluye')+'</h3><p>Criterio fijado antes de las respuestas: '+threshold+' % de acuerdo. Cada criterio tuvo 10 respuestas válidas.</p><div style="overflow-x:auto"><table><thead><tr><th>Criterio</th><th>De acuerdo</th><th>Acuerdo</th><th>Decisión</th></tr></thead><tbody>'+rows+'</tbody></table></div>'+(round===2?'<p>Devuelve al panel los resultados agregados y argumentos anonimizados. Cada persona puede revisar o mantener su valoración sin presión. No cambies el umbral.</p>':'<p><b>Conclusión:</b> '+delphiData.filter(d=>agreement(d.late,10)>=threshold).length+' de 3 criterios alcanzan el umbral. Documenta desacuerdos, cambios entre rondas y límites del panel. El cierre tras tres rondas es una decisión del protocolo de este ejemplo.</p>');
  el.innerHTML=intro+body+'<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px"><button type="button" class="btn" data-reset>Reiniciar</button>'+(round<3?'<button type="button" class="btn pri" data-next>'+(round===0?'Fijar criterio e iniciar':'Siguiente ronda')+'</button>':'')+'</div>';
  const select=el.querySelector('[data-threshold]');if(select){select.value=String(threshold);select.onchange=()=>threshold=Number(select.value)}
  el.querySelector('[data-reset]').onclick=()=>{round=0;threshold=75;draw()};const next=el.querySelector('[data-next]');if(next)next.onclick=()=>{round++;draw()};
 }
 draw();
}
const inputs=[10,16,22,18,12,8];
function queue(arrivals,capacity){
 let pending=0,served=0;
 const history=arrivals.map(a=>{const available=pending+a,done=Math.min(available,capacity);pending=available-done;served+=done;return pending});
 return {history,pending,served,max:Math.max(0,...history),arrivals:arrivals.reduce((a,b)=>a+b,0)};
}
function simulationWidget(el){
 el.innerHTML='<p><b>Modelo didáctico determinista:</b> un servicio universitario recibe estudiantes en seis intervalos de una hora. Las llegadas son hipotéticas; no se trata de una predicción real. Supuesto: los estudiantes llegan al comienzo de cada intervalo y se atienden hasta completar la capacidad de esa hora.</p><div class="field"><label>Capacidad alternativa (estudiantes por hora) <input type="range" min="8" max="24" step="1" value="16" data-cap aria-label="Capacidad alternativa"></label><output data-value></output></div><p>Capacidad base: 12 estudiantes/hora. Llegadas por hora: 10, 16, 22, 18, 12, 8.</p><div data-result aria-live="polite"></div><p><b>Modelo:</b> pendientes al final = máximo(0, pendientes anteriores + llegadas − capacidad). Atendidos = mínimo(capacidad, pendientes anteriores + llegadas).</p><details><summary>Comprobación y límites</summary><p>Si la capacidad es 24, supera todas las llegadas y el saldo pendiente debe ser cero en todas las horas. Si la capacidad es 8, el total atendido debe ser 48 y quedar 38 de los 86 estudiantes. Esto verifica dos casos límite de la implementación, no la validez de los datos reales. Para validar se necesitarían datos observados y comparación con el servicio. Este modelo no calcula tiempos de espera individuales ni variabilidad aleatoria.</p></details>';
 const draw=()=>{const cap=+el.querySelector('[data-cap]').value,a=queue(inputs,12),b=queue(inputs,cap),scale=Math.max(a.max,b.max,1);el.querySelector('[data-value]').textContent=cap+' estudiantes por hora';
 const bars=inputs.map((x,j)=>'<div style="display:grid;grid-template-columns:52px 1fr;gap:7px;align-items:center;margin:8px 0"><span>Hora '+(j+1)+'</span><div><div style="display:flex;align-items:center;gap:6px;margin:3px 0"><span style="display:block;height:10px;min-width:0;width:'+a.history[j]/scale*75+'%;background:#6c7b91;border-radius:3px"></span><small>Base '+a.history[j]+'</small></div><div style="display:flex;align-items:center;gap:6px"><span style="height:10px;min-width:0;width:'+b.history[j]/scale*75+'%;background:#228471;border-radius:3px"></span><small>Alternativa '+b.history[j]+'</small></div></div></div>').join('');
 el.querySelector('[data-result]').innerHTML='<h3>Estudiantes pendientes al cierre de cada hora</h3>'+bars+'<div style="overflow-x:auto"><table><thead><tr><th>Indicador</th><th>Base: 12/h</th><th>Alternativa: '+cap+'/h</th></tr></thead><tbody><tr><td>Atendidos durante las 6 horas</td><td>'+a.served+'</td><td>'+b.served+'</td></tr><tr><td>Pendientes al terminar</td><td>'+a.pending+'</td><td>'+b.pending+'</td></tr><tr><td>Máximo pendiente al cierre de una hora</td><td>'+a.max+'</td><td>'+b.max+'</td></tr></tbody></table></div><p>Compara el resultado con los recursos requeridos: aumentar capacidad tiene costos que el modelo no representa.</p>'};
 el.querySelector('[data-cap]').oninput=draw;draw();
}
api.add=function(M,W,speak){
 previous.call(this,M,W,speak);
 if(M.some(x=>x.t===delphi))return;
 const di=M.length,si=di+1;
 W.methodDelphi=delphiWidget;W.methodSimulation=simulationWidget;
 M.push({lv:1,t:delphi,intro:'Aprende a diseñar rondas de consulta a expertos para explorar, priorizar y evaluar criterios. Distingue acuerdo, desacuerdo y evidencia empírica.',s:[
 {h:'Qué es el método Delphi',b:'<p>El método Delphi se desarrolló en RAND y fue descrito en un artículo de Norman Dalkey y Olaf Helmer en 1963. Recoge opiniones independientes mediante rondas sucesivas, resume las respuestas y devuelve información al panel para reconsiderar los juicios. Puede identificar acuerdos y desacuerdos en problemas complejos; no convierte una opinión consensuada en un hecho comprobado.</p><p>Sus características clásicas incluyen anonimato de las respuestas frente al panel, iteración, retroalimentación controlada y síntesis grupal. Se usa en prospectiva, priorización, política pública y desarrollo de criterios o instrumentos.</p>'+refsD},
 {h:'Diseño, instrumentos y procedimiento',b:'<ol><li>Delimita el problema y el propósito de la consulta.</li><li>Define criterios explícitos de experiencia, diversidad y selección del panel. No hay un tamaño universal.</li><li>Diseña el cuestionario y fija antes de recolectar las respuestas la definición de consenso, tratamiento de datos perdidos y criterio de cierre.</li><li>Primera ronda: explora preguntas abiertas o utiliza ítems fundamentados, según el diseño.</li><li>Resume las respuestas y devuelve información agregada y argumentos sin identificar a los expertos; las rondas posteriores permiten revisar las valoraciones.</li><li>Reporta resultados por ronda, desacuerdos, abandonos y decisiones, con límites metodológicos.</li></ol><p><b>Herramientas:</b> formularios, hojas de cálculo y matrices por ítem y ronda. Un solo juicio de expertos no equivale a Delphi.</p>'},
 {h:'Consenso: medir sin forzar',b:'<p>Una forma posible de operacionalizar el consenso es el porcentaje de acuerdo: respuestas de acuerdo ÷ respuestas válidas × 100. Otras medidas dependen de la escala y del diseño: mediana, rango intercuartílico y estabilidad. Diamond et al. (2014) hallaron variabilidad en las definiciones y un umbral mediano del 75 % entre los estudios que usaron acuerdo porcentual. No es un umbral obligatorio.</p><p><b>Ejemplo hipotético:</b> 8 de 10 expertos valoran un criterio con 4 o 5 puntos. Acuerdo = 80 %. Si el umbral preestablecido era 75 %, se alcanza; si era 90 %, no se alcanza.</p><p><b>Ventaja:</b> sistematiza conocimiento disperso y puede reducir la presión grupal. <b>Limitaciones:</b> selección del panel, pérdida de participantes, formulación de preguntas, sesgos y riesgo de confundir consenso con certeza.</p>'},
 {h:'Delphi y validación de instrumentos e innovación',b:'<p>En educación, puede ayudar a elaborar criterios para una guía, revisar pertinencia de ítems o priorizar requisitos de un prototipo. En innovación, permite valorar factibilidad o riesgos con especialistas, pero debe complementarse con observación del usuario, pilotos y evidencia de uso. No reemplaza las pruebas psicométricas cuando son pertinentes.</p><p>Entregable del investigador: protocolo, caracterización del panel, matriz de respuestas por ronda, resumen de acuerdos y desacuerdos, y justificación del cierre.</p>'},
 {h:'Simulador de tres rondas Delphi',w:'methodDelphi'}
 ],quiz:[
 q('¿Qué diferencia a Delphi de un juicio de expertos de una sola ronda?',[['La iteración con devolución controlada de resultados',''],['El uso obligatorio de 30 expertos','No existe un tamaño universal.'],['Que siempre sea presencial','El anonimato y las rondas pueden ser a distancia.']],0,'Piensa en la posibilidad de reconsiderar juicios.','Delphi integra rondas, retroalimentación y valoración independiente.',0),
 q('¿Cuándo debe fijarse el umbral de consenso?',[['Después de elegir los resultados favorables','Eso introduce sesgo.'],['Antes de recolectar las valoraciones',''],['Siempre debe ser 100 %','No existe un umbral obligatorio.']],1,'Define el protocolo antes de observar las respuestas.','El criterio previo limita decisiones oportunistas.',2),
 q('¿Qué significa que 8 de 10 expertos estén de acuerdo?',[['El criterio es científicamente verdadero','El acuerdo no prueba causalidad ni validez externa.'],['El producto ya satisface a todos los usuarios','Se necesitan pruebas con usuarios.'],['El acuerdo observado es del 80 %','']],2,'Divide quienes acuerdan entre las respuestas válidas.','Alcanza el criterio si el umbral fijado es menor o igual a 80 %.',2)
 ]});
 M.push({lv:1,t:simulation,intro:'Construye un modelo computacional, varía sus parámetros y compara escenarios. Aprende a distinguir resultados simulados de evidencia observada.',s:[
 {h:'Qué es la simulación computacional',b:'<p>Es el uso de una representación formal implementada en un ordenador para explorar el comportamiento de un sistema bajo determinados supuestos. Puede complementar investigaciones experimentales y observacionales o ayudar a diseñar experimentos. No tiene un único autor: Metropolis y Ulam (1949) son referentes históricos del método Monte Carlo, una familia particular de simulaciones.</p><p>Se aplica en logística, educación, salud, movilidad, ingeniería y análisis de políticas públicas. Permite explorar escenarios sin intervenir inmediatamente en el sistema real; sus inferencias dependen de la adecuación del modelo.</p>'+refsS},
 {h:'Tipos de modelos y herramientas gratuitas',b:'<div style="overflow-x:auto"><table><thead><tr><th>Tipo</th><th>Ejemplo</th><th>Herramienta</th></tr></thead><tbody><tr><td>Monte Carlo</td><td>Estimar la distribución de un resultado mediante muestreo aleatorio.</td><td>Python o R</td></tr><tr><td>Eventos discretos</td><td>Colas de atención, llegadas y servicios.</td><td><a href="https://simpy.readthedocs.io/en/stable/" target="_blank" rel="noopener">SimPy (Python)</a></td></tr><tr><td>Basado en agentes</td><td>Interacciones entre individuos y efectos colectivos.</td><td><a href="https://www.netlogo.org/" target="_blank" rel="noopener">NetLogo</a></td></tr><tr><td>Paso de tiempo determinista</td><td>Balance de pendientes al cierre de cada hora.</td><td>Hoja de cálculo o JavaScript</td></tr></tbody></table></div><p>Estos enfoques no son excluyentes; un modelo puede combinar técnicas. NetLogo es gratuito y abierto; SimPy es un paquete de Python. El simulador de este tema usa pasos discretos de tiempo con entradas fijas, no asignaciones aleatorias ni un modelo de eventos discretos de espera individual.</p>'},
 {h:'Procedimiento metodológico',b:'<ol><li>Formula la pregunta y define el propósito del modelo.</li><li>Define límites, variables, unidades, relaciones, parámetros, supuestos y fuentes de datos.</li><li>Construye el modelo conceptual y prográmalo.</li><li>Verifica que la implementación realiza los cálculos previstos: pruebas de casos límite y conservación de cantidades.</li><li>Valida su utilidad para el propósito: contrasta con datos observados y/o evidencia apropiada y documenta los límites; calibra con datos cuando sea necesario.</li><li>Ejecuta escenarios comparables; si hay aleatoriedad, controla semillas y realiza réplicas suficientes.</li><li>Analiza sensibilidad e incertidumbre, interpreta resultados y documenta código, versión, entradas y limitaciones.</li></ol><p>Verificación: ¿se implementó bien el modelo? Validación: ¿el modelo representa adecuadamente el sistema para el uso previsto? (Sargent, 2013).</p>'},
 {h:'Caso práctico: atención universitaria',b:'<p>Datos hipotéticos: en seis intervalos llegan 10, 16, 22, 18, 12 y 8 estudiantes; hay 86 llegadas. Se compara una capacidad de 12 estudiantes/hora con otras capacidades. Al cierre de cada hora se computan pendientes y atendidos.</p><p><b>Pregunta:</b> ¿cómo cambia el número de pendientes si aumentamos o reducimos la capacidad? <b>Indicadores:</b> número atendido, pendientes finales y máximo pendiente al cierre de una hora.</p><p><b>Ventajas:</b> permite experimentar bajo supuestos explícitos y comparar escenarios. <b>Limitaciones:</b> entradas no representativas, supuestos inadecuados o errores de programación pueden producir conclusiones engañosas. Un escenario no constituye un pronóstico validado.</p>'},
 {h:'Simulador de escenarios de atención',w:'methodSimulation'}
 ],quiz:[
 q('¿Qué demuestra verificar la implementación con casos límite?',[['Que el código reproduce las reglas previstas para esos casos',''],['Que el sistema real se comportará igual','La validación requiere evidencia apropiada.'],['Que ya no es necesario contrastar datos','Verificación y validación son distintas.']],0,'Distingue código de realidad.','La verificación comprueba el comportamiento de la implementación; la validación depende del propósito y evidencia.',2),
 q('Si llegan 22 estudiantes, hay 4 pendientes previos y la capacidad es 12, ¿cuántos quedan al cierre?',[['10','Faltan los 4 pendientes previos.'],['14',''],['26','Falta descontar la capacidad.']],1,'Suma los pendientes y las llegadas; resta los atendidos.','4 + 22 − 12 = 14 pendientes.',3),
 q('¿Qué debes reportar junto con los resultados simulados?',[['Solo el escenario más favorable','Sesga la interpretación.'],['Una promesa de que la predicción se cumplirá','Los resultados dependen de los supuestos.'],['Supuestos, datos, parámetros, verificación y límites','']],2,'Otra persona debería poder revisar el modelo.','La trazabilidad y la incertidumbre son esenciales para valorar las conclusiones.',2)
 ]});
 const m=M.find(x=>x.t==='Enfoques, alcances y diseños'&&(x.mode||'x')==='x');
 if(m)m.s.push({h:'Métodos complementarios: Delphi y simulación',b:'<p>Selecciona según la pregunta. Delphi sistematiza conocimientos y juicios de expertos; simulación computacional experimenta con modelos de sistemas. Ninguno sustituye la obtención de evidencia cuando es necesaria.</p><ul><li><a href="#t'+di+'/pres">Método Delphi: consenso de expertos</a></li><li><a href="#t'+si+'/pres">Simulación computacional: modelos y escenarios</a></li></ul>'});
 const v=M.find(x=>x.t==='Validar, adaptar y traducir instrumentos'&&(x.mode||'x')==='x');
 if(v)v.s.push({h:'Cuándo recurrir a Delphi',b:'<p>Cuando se necesita un proceso iterativo de consulta para revisar criterios o ítems, se puede diseñar un Delphi. Si solo se consulta una vez, es juicio de expertos; no equivale al método Delphi. <a href="#t'+di+'/pres">Ver procedimiento y simulador Delphi</a>.</p>'});
};
})();
