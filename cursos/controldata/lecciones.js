/* ControlData — 14 clases. Datos ficticios; microcurrículo presencial adaptado a herramientas web. */
window.CONTROLDATA_LESSONS=[
  [
    "Contexto y captura",
    "La necesidad y el entorno",
    "https://sheets.google.com/",
    "Google Sheets",
    [
      [
        "Conoce OfiCentro",
        "OfiCentro, distribuidora ficticia de papelería con sedes Centro, Norte y Sur, registra ventas y gastos dispersos. El gerente necesita conocer la rentabilidad y detectar incumplimientos. Un dato representa una observación; una fila representa una transacción. La minería de datos identifica patrones útiles: por ejemplo, qué producto tiene más ventas en cada sede.",
        "Caso empresarial",
        "Empresa|OfiCentro",
        "Usuario|Gerente",
        "Necesidad|Control de ventas y rentabilidad",
        "Producto|ControlData"
      ],
      [
        "Reconoce la interfaz",
        "Abre Google Sheets e inicia sesión con una cuenta gratuita. Pulsa En blanco. Renombra el archivo ControlData – OfiCentro. Localiza menús, barra de herramientas, cuadro de nombre, barra de fórmulas, columnas, filas y pestañas. Pulsa A1 y escribe una etiqueta; selecciona B1 y escribe un número. En Archivo → Configuración selecciona Colombia y zona horaria Bogotá. Activa nombres de funciones en inglés si aparece esa opción. Las fórmulas del taller usan ; como separador; si tu configuración exige coma, sustitúyelo.",
        "Google Sheets · esquema",
        "Menús|Archivo · Editar · Ver · Insertar · Datos · Extensiones",
        "Cuadro de nombre|A1",
        "Barra de fórmulas|=SUM(A1:A3)",
        "Pestañas|Bruta · Productos · Metas",
        "@sheets"
      ],
      [
        "Importa los archivos",
        "Descarga los tres CSV. En Sheets elige Archivo → Importar → Subir; selecciona Bruta.csv, elige Insertar hoja nueva y separador coma (o detectar automáticamente). Renombra la hoja Bruta. Repite para Productos y Metas. Conserva Bruta intacta; elige una celda de fecha, otra de texto y otra numérica. Los registros, precios y metas son datos simulados de la semana del 30 de noviembre al 6 de diciembre de 2026.",
        "Estructura de datos",
        "Bruta|ID, Fecha, Sucursal, SKU, Unidades, Precio, Costo, Gasto, Estado",
        "Productos|SKU, Producto, Costo",
        "Metas|Sucursal, MetaSemanal",
        "@data"
      ]
    ],
    "Archivo con Bruta, Productos y Metas; diccionario de los nueve campos."
  ],
  [
    "Contexto y captura",
    "Captura de datos con Forms",
    "https://forms.google.com/",
    "Google Forms",
    [
      [
        "Reconoce el entorno",
        "Abre Forms → En blanco. Identifica pestañas Preguntas, Respuestas y Configuración, barra para añadir preguntas y vista previa (ojo). Nombra el formulario Registro de ventas OfiCentro. No recolectes correos ni datos personales de clientes.",
        "Google Forms · esquema",
        "Preguntas|Diseño",
        "Respuestas|Registros",
        "Configuración|Permisos",
        "Vista previa|Probar"
      ],
      [
        "Construye el formulario",
        "Añade preguntas obligatorias en este orden y con estos nombres exactos: ID (respuesta corta, identificador único), Fecha (fecha), Sucursal (lista Centro, Norte, Sur), SKU (lista P01…P06), Unidades, Precio, Costo, Gasto (respuestas cortas con validación numérica), Estado (lista Pagado, Pendiente, Anulado). En Unidades usa número mayor que cero; en los montos número mayor o igual que cero. La limpieza posterior comprueba que son enteros.",
        "Google Forms · pregunta",
        "ID|F001",
        "Sucursal|Norte",
        "SKU|P02",
        "Unidades|Número positivo",
        "Estado|Pagado"
      ],
      [
        "Conecta y comprueba",
        "En Respuestas pulsa el icono de Sheets para vincular una hoja de cálculo existente. Selecciona ControlData y renombra la pestaña de respuestas Captura. Comprueba que Marca temporal es la primera columna y los nueve encabezados siguen exactamente el orden anterior. Usa Publicar o Enviar según la interfaz y completa dos pruebas con IDs F001 y F002, fechas de la semana simulada y datos del catálogo. Revisa que aparecen dos filas. No edites las respuestas directamente.",
        "Formulario conectado",
        "Captura!A|Marca temporal",
        "Captura!B:J|9 campos",
        "Prueba|F001 y F002",
        "@forms"
      ]
    ],
    "Formulario conectado y dos registros de prueba; conserva el enlace de respuesta."
  ],
  [
    "Contexto y captura",
    "Limpieza y transformación",
    "https://colab.research.google.com/",
    "Google Colab",
    [
      [
        "Detecta problemas",
        "Duplica Bruta y trabaja en la copia. Selecciona el rango → Datos → Limpieza de datos → Recortar espacios en blanco. Revisa IDs repetidos, sedes con espacios, fechas inválidas y unidades vacías. Quitar duplicados sirve para filas idénticas; no borres todas las filas que comparten SKU. Un vacío no equivale a cero.",
        "Auditoría",
        "Texto| norte → Norte",
        "Identificador|Duplicado V001",
        "Producto|P99 no existe",
        "Fecha|2026-13-01 inválida",
        "@cleanup"
      ],
      [
        "Abre tu primer cuaderno",
        "Descarga ControlData_Limpieza.ipynb y Bruta.csv. Abre Colab, inicia sesión, usa Archivo → Subir cuaderno (o pestaña Subir del cuadro inicial) y selecciona el .ipynb. Localiza el menú Archivo, botones + Código / + Texto, triángulo ▶ a la izquierda de cada celda y panel Archivos con icono de carpeta. Conecta el entorno si se solicita. No necesitas instalar Python ni activar GPU.",
        "Colab · esquema",
        "Archivo|Subir cuaderno",
        "Celda de texto|Instrucciones",
        "Celda de código|▶ Ejecutar",
        "Archivos|Carpeta temporal",
        "@notebook"
      ],
      [
        "Ejecuta la carga",
        "En la primera celda de código pulsa ▶. Lee el aviso de ejecución y continúa solo si es tu cuaderno del taller. Cuando aparezca Elegir archivos, selecciona Bruta.csv. La instrucción pd.read_csv transforma el CSV en una tabla llamada bruta. Comprueba el resultado: 46 filas y las primeras cinco observaciones.",
        "Colab · celda 1",
        "import pandas as pd|Biblioteca",
        "files.upload()|Elegir Bruta.csv",
        "pd.read_csv(...)|Leer tabla",
        "Salida|Filas: 46",
        "@notebook"
      ],
      [
        "Ejecuta la limpieza",
        "Pulsa ▶ en la segunda celda. Sigue los comentarios: duplicados exactos, espacios, normalización, IDs conflictivos, fecha, catálogo y valores numéricos. El código separa las filas inválidas en una tabla de auditoría. Comprueba que quedan 42 válidas y 4 excluidas; identifica cada motivo. No ejecutes la descarga hasta validar los conteos.",
        "Colab · celda 2",
        "Entrada|46",
        "Limpia|42",
        "Rechazos|4",
        "Control|42 + 4 = 46",
        "@notebook"
      ],
      [
        "Descarga e importa",
        "Ejecuta la última celda de código. Autoriza las dos descargas si el navegador lo solicita. Importa Limpia.csv mediante Archivo → Importar → Subir → Insertar hoja nueva en Sheets; renombra la pestaña Limpia. Importa Rechazos.csv en otra pestaña. Verifica 42 filas sin encabezado. Guarda el cuaderno con Archivo → Guardar una copia en Drive si quieres conservarlo; el entorno temporal puede caducar.",
        "Colab → Sheets",
        "Limpia.csv|42 filas",
        "Rechazos.csv|4 filas con motivo",
        "Bruta|Se conserva",
        "@notebook"
      ]
    ],
    "Cuaderno ejecutado, Limpia y Rechazos importadas, evidencia del control 46 = 42 + 4."
  ],
  [
    "Funciones y procesamiento",
    "Fórmulas, operadores y referencias",
    "https://sheets.google.com/",
    "Google Sheets",
    [
      [
        "Construye las columnas",
        "En Limpia escribe J1 Venta, K1 CostoTotal, L1 Utilidad, M1 Margen. En J2 escribe =IF(I2=\"Anulado\";0;E2*F2). En K2 =IF(I2=\"Anulado\";0;E2*G2). En L2 =IF(I2=\"Anulado\";0;J2-K2-H2). En M2 =IFERROR(L2/J2;0). Selecciona J2:M2 y arrastra el controlador de relleno hasta la última fila. El gasto corresponde a la transacción; los anulados valen cero en ventas y utilidad.",
        "Google Sheets · fórmulas",
        "J2|=IF(I2=\"Anulado\";0;E2*F2)",
        "K2|=IF(I2=\"Anulado\";0;E2*G2)",
        "L2|=IF(I2=\"Anulado\";0;J2-K2-H2)",
        "M2|=IFERROR(L2/J2;0)"
      ],
      [
        "Operadores y jerarquía",
        "Crea hoja Prueba. En A1 escribe =2+3*4 y en A2 =(2+3)*4. Compara 14 y 20. Usa =Limpia!J2>Limpia!K2 para comparar. Practica +, −, *, /, ^, =, <>, >= y <=. En Limpia selecciona J:L y Formato → Número → Moneda; M como porcentaje. Margen es utilidad / venta.",
        "Jerarquía",
        "Paréntesis|Primero",
        "Potencia|Antes de multiplicar",
        "Multiplicación/división|Antes de sumar",
        "Comparación|TRUE/FALSE"
      ],
      [
        "Referencias",
        "En Prueba B1 escribe 5% como tasa simulada. En B2 escribe =Limpia!J2*$B$1 y arrastra. Verifica que J2 pasa a J3, pero $B$1 permanece. Compara A1 (relativa), $A$1 (absoluta), $A1 y A$1 (mixtas). No sumes esta comisión de prueba al gasto: es un ejercicio independiente.",
        "Referencias",
        "Relativa|A1",
        "Absoluta|$A$1",
        "Mixta|$A1 / A$1",
        "Resultado|Tasa fija"
      ]
    ],
    "Cuatro columnas calculadas y prueba de precedencia y referencias."
  ],
  [
    "Funciones y procesamiento",
    "Funciones matemáticas",
    "https://sheets.google.com/",
    "Google Sheets",
    [
      [
        "SUM y SUMIF",
        "Crea Indicadores. En A1 Sucursal; A2 Centro, A3 Norte, A4 Sur; B1 Ventas. En B2 =SUMIF(Limpia!C2:C;A2;Limpia!J2:J) y arrastra hasta B4. En B5 =SUM(B2:B4). Compara con =SUM(Limpia!J2:J). SUM equivale a SUMA, SUMIF a SUMAR.SI.",
        "Indicadores",
        "A2|Centro",
        "B2|=SUMIF(Limpia!C2:C;A2;Limpia!J2:J)",
        "B5|=SUM(B2:B4)"
      ],
      [
        "SUMIFS y SUMPRODUCT",
        "C1 Recaudado; C2 =SUMIFS(Limpia!J2:J;Limpia!C2:C;A2;Limpia!I2:I;\"Pagado\"). Arrastra. En otra celda verifica =SUMPRODUCT((Limpia!I2:I43<>\"Anulado\")*Limpia!E2:E43*Limpia!F2:F43). El rango 2:43 corresponde a los 42 registros iniciales; amplíalo si cambia la base. SUMIFS y SUMPRODUCT equivalen a SUMAR.SI.CONJUNTO y SUMAPRODUCTO. Los pendientes son ventas, no recaudo.",
        "Cálculo",
        "SUMIFS|Sede + estado",
        "SUMPRODUCT|Cantidad × precio",
        "Comprobación|Igual al total de ventas"
      ],
      [
        "Utilidad y margen",
        "D1 Utilidad; D2 =SUMIF(Limpia!C2:C;A2;Limpia!L2:L). E1 Margen; E2 =IFERROR(D2/B2;0). Copia hasta fila 4. Para margen global divide SUM(D2:D4) entre SUM(B2:B4), no promedies porcentajes. Ordena mentalmente las sedes por ventas y por rentabilidad: no necesariamente coinciden.",
        "Indicadores",
        "D|Utilidad",
        "E|Margen",
        "Interpretación|Rentabilidad vs. volumen"
      ]
    ],
    "Resumen de ventas, recaudo, utilidad y margen por sede."
  ],
  [
    "Funciones y procesamiento",
    "Conteos y promedios",
    "https://sheets.google.com/",
    "Google Sheets",
    [
      [
        "Cuenta observaciones",
        "Crea hoja Conteos. Prueba =COUNTA(Limpia!A2:A), =COUNT(Limpia!E2:E), =COUNTBLANK(Limpia!E2:E43), =COUNTIF(Limpia!I2:I;\"Pagado\") y =COUNTIFS(Limpia!C2:C;\"Norte\";Limpia!I2:I;\"Pendiente\"). Explica diferencia entre contar números, celdas no vacías, vacíos y condiciones. No cuentes toda una columna vacía con COUNTBLANK.",
        "Funciones",
        "COUNT / CONTAR|Numéricas",
        "COUNTA / CONTARA|No vacías",
        "COUNTBLANK|Vacías del rango",
        "COUNTIF / COUNTIFS|Condiciones"
      ],
      [
        "Máximo, mínimo y promedio",
        "En Conteos prueba =MAX(Limpia!J2:J), =MIN(FILTER(Limpia!J2:J;Limpia!A2:A<>\"\";Limpia!I2:I<>\"Anulado\")) y =AVERAGE(FILTER(Limpia!J2:J;Limpia!A2:A<>\"\";Limpia!I2:I<>\"Anulado\")). Excluye anulados del ticket medio, pues no son ventas efectivas.",
        "Estadísticos",
        "MAX|Mayor venta",
        "MIN|Menor venta válida",
        "AVERAGE / PROMEDIO|Ticket medio"
      ],
      [
        "Promedios condicionados",
        "Escribe =AVERAGEIF(Limpia!I2:I;\"Pagado\";Limpia!J2:J) y =AVERAGEIFS(Limpia!J2:J;Limpia!C2:C;\"Centro\";Limpia!I2:I;\"Pagado\"). Compara ticket pagado global y de Centro; si no hay casos, interpreta el error de división como ausencia de observaciones, no como venta cero.",
        "Promedios",
        "AVERAGEIF / PROMEDIO.SI|Una condición",
        "AVERAGEIFS / PROMEDIO.SI.CONJUNTO|Varias condiciones"
      ]
    ],
    "Cuadro con conteos, extremos, promedios y explicación."
  ],
  [
    "Funciones y procesamiento",
    "Búsqueda, referencia y lógica",
    "https://sheets.google.com/",
    "Google Sheets",
    [
      [
        "BUSCARV / VLOOKUP",
        "En Limpia N1 Producto y N2 =IFERROR(VLOOKUP(D2;Productos!A:C;2;FALSE);\"No encontrado\"). O1 CostoCatalogo y O2 =IFERROR(VLOOKUP(D2;Productos!A:C;3;FALSE);\"\"). Copia hacia abajo. Busca por SKU en la primera columna del catálogo. FALSE exige coincidencia exacta. Verifica un producto manualmente.",
        "Catálogo",
        "SKU|P01",
        "VLOOKUP / BUSCARV|Columna de resultado",
        "FALSE|Exacta"
      ],
      [
        "BUSCARH y BUSCAR",
        "En Prueba crea A5:C6 con P01, P02, P03 en fila 5 y los respectivos costos 16500, 8500, 12000 en fila 6. Usa =HLOOKUP(\"P02\";A5:C6;2;FALSE). En E2:F4 crea umbrales ascendentes 0,80,100 y etiquetas Bajo, En progreso, Cumple. Usa =LOOKUP(90;E2:E4;F2:F4). Devuelve En progreso. BUSCARH busca por fila y BUSCAR aproxima en datos ordenados.",
        "Búsqueda",
        "HLOOKUP / BUSCARH|8500",
        "LOOKUP / BUSCAR|90 → En progreso",
        "Condición|Umbrales ordenados"
      ],
      [
        "SI, Y, O",
        "En Limpia P1 Alerta; P2 =IF(OR(I2=\"Pendiente\";AND(I2<>\"Anulado\";L2<0));\"Revisar\";\"OK\"). Q1 AlertaCosto; Q2 =IF(AND(I2<>\"Anulado\";O2<>\"\";G2<>O2);\"Revisar costo\";\"OK\"). Arrastra. Prueba un pendiente, una pérdida y un costo diferente. IF=SI, AND=Y, OR=O. En Indicadores F1 Meta y F2 =VLOOKUP(A2;Metas!A:B;2;FALSE); G1 Cumplimiento, G2 =B2/F2; H1 Alerta, H2 =IF(G2<1;\"Meta incumplida\";\"Meta cumplida\"). Arrastra F:H hasta fila 4.",
        "Reglas de negocio",
        "IF / SI|Decisión",
        "AND / Y|Todas",
        "OR / O|Alguna",
        "Meta|Ventas / objetivo"
      ]
    ],
    "Catálogo relacionado y alertas de transacción y meta."
  ],
  [
    "Análisis y visualización",
    "Filtros y subtotales",
    "https://sheets.google.com/",
    "Google Sheets",
    [
      [
        "Filtra",
        "En Limpia selecciona A1:Q43 → Datos → Crear un filtro. Abre el filtro de Sucursal y elige Norte; Estado → Pendiente. Prueba filtro por condición en Utilidad: menor que 0. Comprueba que las filas siguen existiendo al quitar el filtro.",
        "Filtro",
        "Texto|Norte",
        "Estado|Pendiente",
        "Número|Utilidad < 0"
      ],
      [
        "Color y vistas",
        "Selecciona P2:P43 → Formato → Formato condicional. Regla Texto es exactamente Revisar, relleno amarillo. Abre el filtro de P y elige Filtrar por color. Usa Datos → Vistas de filtro cuando necesites guardar una revisión individual sin alterar la vista de otros usuarios.",
        "Formato condicional",
        "Regla|Texto Revisar",
        "Color|Amarillo",
        "Vista|Revisión gerente"
      ],
      [
        "Subtotales",
        "Fuera del rango filtrado, en S2 escribe =SUBTOTAL(109;J2:J43), S3 =SUBTOTAL(103;A2:A43). Cambia filtros y observa los valores. 109 suma y 103 cuenta celdas no vacías visibles, ignorando filas filtradas y ocultas manualmente. Al quitar filtros, compara S2 con SUM(J2:J43).",
        "Subtotales",
        "109|Suma visible",
        "103|Conteo visible",
        "Quitar filtro|Recuperar total"
      ]
    ],
    "Vista de revisión y dos subtotales dinámicos."
  ],
  [
    "Análisis y visualización",
    "Tablas dinámicas",
    "https://sheets.google.com/",
    "Google Sheets",
    [
      [
        "Reconoce el editor",
        "Quita los filtros anteriores. Selecciona Limpia!A1:Q43 → Insertar → Tabla dinámica → Nueva hoja. En el panel Editor de tablas dinámicas identifica Filas, Columnas, Valores y Filtros. Añade Sucursal a Filas, Venta y Utilidad a Valores (SUMA). Renombra TD_Sedes.",
        "Editor de tablas dinámicas",
        "Filas|Sucursal",
        "Valores|SUMA Venta · SUMA Utilidad",
        "Filtro|Estado"
      ],
      [
        "Cruza dos dimensiones",
        "Inserta otra tabla dinámica desde el mismo rango. Filas: SKU; Columnas: Sucursal; Valores: SUMA Unidades; Filtro: Estado, excluye Anulado. Identifica los productos con más unidades vendidas. No confundas unidades vendidas con inventario disponible.",
        "Tabla dinámica",
        "Filas|SKU",
        "Columnas|Sucursal",
        "Valores|SUMA Unidades"
      ],
      [
        "Verifica consistencia",
        "Compara TD_Sedes con Indicadores. Los totales deben coincidir si usan los mismos registros y filtros. Ajusta el rango de origen si agregas filas. Al crear gráficos, excluye la fila Total general para evitar contabilizar los datos dos veces.",
        "Control",
        "SUMIF|Total manual",
        "Tabla dinámica|Total resumido",
        "Revisión|Rango y filtros"
      ]
    ],
    "Dos tablas dinámicas y conclusión por producto y sede."
  ],
  [
    "Análisis y visualización",
    "Estadística descriptiva y frecuencias",
    "https://sheets.google.com/",
    "Google Sheets",
    [
      [
        "Tendencia central",
        "Crea Estadistica. A1 Ticket válido; A2 =FILTER(Limpia!J2:J;Limpia!A2:A<>\"\";Limpia!I2:I<>\"Anulado\"). En C2 =AVERAGE(A2:A), C3 =MEDIAN(A2:A), C4 =IFERROR(MODE(A2:A);\"Sin moda repetida\"). La media resume, la mediana resiste extremos y la moda identifica valores frecuentes (puede haber varias).",
        "Estadística",
        "AVERAGE|Media",
        "MEDIAN|Mediana",
        "MODE|Moda"
      ],
      [
        "Dispersión",
        "En C5 escribe =STDEV.P(A2:A) y en C6 =VAR.P(A2:A) para el conjunto completo de registros del periodo de práctica. Si se trata de una muestra de un universo mayor, usa STDEV.S y VAR.S. La desviación se expresa en COP; la varianza en COP². Interpreta si las ventas están concentradas o dispersas.",
        "Dispersión",
        "STDEV.P|Desviación poblacional",
        "VAR.P|Varianza poblacional",
        "STDEV.S / VAR.S|Muestrales"
      ],
      [
        "Distribución de frecuencias",
        "En E2:E5 escribe límites 50000,100000,200000,400000. En F2 =FREQUENCY(A2:A;E2:E5), devuelve cinco filas (la última >400000). G2 =SUM($F$2:F2); H2 =F2/SUM($F$2:$F$6); I2 =SUM($H$2:H2). Copia G:I hasta fila 6. Formatea H:I como porcentaje. Comprueba G6=COUNT(A2:A) e I6=100%.",
        "Tabla de frecuencias",
        "F|Absoluta",
        "G|Absoluta acumulada",
        "H|Relativa",
        "I|Relativa acumulada"
      ]
    ],
    "Estadísticos, cinco intervalos y validación de frecuencias."
  ],
  [
    "Análisis y visualización",
    "Gráficos e interpretación",
    "https://sheets.google.com/",
    "Google Sheets",
    [
      [
        "Reconoce el editor",
        "Selecciona Indicadores!A1:B4 → Insertar → Gráfico. En Editor de gráficos, Configuración permite elegir rango y tipo; Personalizar ajusta título y ejes. Prueba columnas y barras para comparar sedes; circular para participación del total positivo. No incluyas B5.",
        "Editor de gráficos",
        "Configuración|Rango y tipo",
        "Personalizar|Título y ejes",
        "Columnas / barras|Comparar"
      ],
      [
        "Evolución y relación",
        "Crea tabla dinámica con Fecha en Filas y Venta, Utilidad en Valores. Inserta línea para tendencia diaria, área para volumen y combinado para venta/utilidad. Para dispersión selecciona dos columnas numéricas alineadas: Unidades y Venta de registros no anulados. Explica la relación observada sin afirmar causalidad.",
        "Gráficos",
        "Líneas / áreas|Evolución",
        "Combinado|Venta + utilidad",
        "Dispersión|Unidades vs. venta"
      ],
      [
        "Distribución y comparación",
        "Selecciona Estadistica!A1:A y crea histograma de tickets. Prueba gráfico radial con indicadores normalizados a escala comparable. El gráfico de superficie 3D del microcurrículo se estudia conceptualmente; Sheets no ofrece un equivalente nativo. No mezcles COP y porcentajes sin transformar. Explica qué tipo ayuda a tomar cada decisión.",
        "Gráficos",
        "Histograma|Distribución",
        "Radial|Variables comparables",
        "Superficie|Concepto, no nativo"
      ]
    ],
    "Gráficos apropiados e interpretación de tres resultados."
  ],
  [
    "Análisis y visualización",
    "Informe interactivo en Data Studio",
    "https://lookerstudio.google.com/",
    "Data Studio (antes Looker Studio)",
    [
      [
        "Reconoce la interfaz",
        "Entra con tu cuenta gratuita. Pulsa Crear → Informe. Identifica lienzo, menú Insertar o Añadir gráfico, Añadir datos, panel de propiedades y modo Ver/Editar. No elijas Data Studio Pro, conectores de terceros ni BigQuery. Los nombres pueden variar según idioma.",
        "Data Studio · esquema",
        "Lienzo|Informe",
        "Añadir datos|Fuente",
        "Añadir gráfico|Visual",
        "Propiedades|Dimensión y métrica",
        "@studio"
      ],
      [
        "Conecta Sheets",
        "En Añadir datos selecciona el conector de Google Sheets. Autoriza tu cuenta, elige archivo ControlData y hoja Limpia, usa primera fila como encabezados y añade al informe. Comprueba tipos: Fecha como fecha, Venta y Utilidad como números, Sucursal y Producto como texto. Si la fecha se importó como texto, convierte en Sheets antes de conectar.",
        "Fuente de datos",
        "Conector|Google Sheets",
        "Hoja|Limpia",
        "Dimensiones|Fecha · Sucursal · Producto",
        "Métricas|Venta · Utilidad"
      ],
      [
        "Construye el informe",
        "Inserta tarjetas para SUM(Venta) y SUM(Utilidad), tabla por Sucursal, barras por Producto y serie temporal por Fecha. En Añadir un control agrega lista desplegable Sucursal y control de intervalo de fechas. Para margen global crea campo calculado SUM(Utilidad)/SUM(Venta) y formato porcentaje; no promedies Margen por fila.",
        "Informe OfiCentro",
        "Tarjetas|Ventas · utilidad",
        "Barras|Productos",
        "Serie temporal|Fecha",
        "Controles|Sucursal · fechas"
      ],
      [
        "Comprueba y comparte",
        "Cambia a Ver, filtra Norte y verifica cifras contra Indicadores. Restablece filtros. Comparte solo con tu profesor o equipo autorizado mediante permisos privados. La actualización depende de la frescura de datos de la fuente; no prometas tiempo real. Conserva la URL privada.",
        "Informe interactivo",
        "Prueba|Centro → Norte",
        "Control|Totales coincidentes",
        "Acceso|Restringido",
        "@studio"
      ]
    ],
    "Informe con filtros funcionales y validación de los totales."
  ],
  [
    "Automatización",
    "Macros y primeros pasos en Apps Script",
    "https://sheets.google.com/",
    "Google Sheets / Apps Script",
    [
      [
        "Graba tu primera macro",
        "Crea una hoja PruebaMacro. En A1 escribe Sucursal, B1 Ventas y C1 Utilidad. Selecciona A1:C1. Ve a Extensiones → Macros → Grabar macro. Escoge referencias absolutas. Aplica negrita, fondo verde claro y centrado al rango; pulsa Guardar y nómbrala FormatoEncabezado. Si pide autorización, revisa los permisos de tu propio archivo.",
        "Grabadora de macros",
        "Extensiones|Macros",
        "Grabar macro|Referencias absolutas",
        "Acciones|Negrita · relleno · centrado",
        "Guardar|FormatoEncabezado",
        "@macro"
      ],
      [
        "Ejecuta y compara",
        "Quita el formato de A1:C1. Ve a Extensiones → Macros → FormatoEncabezado y ejecútala. Comprueba que recupera el formato. Graba una segunda macro con referencias relativas para aplicar formato a la selección actual. Prueba en otro rango. Una macro reproduce acciones; no interpreta datos por sí sola.",
        "Macro",
        "Absoluta|Mismo rango",
        "Relativa|Selección actual",
        "Comprobación|Formato restaurado"
      ],
      [
        "Reconoce Apps Script",
        "En tu hoja ControlData abre Extensiones → Apps Script. Identifica editor central, lista Archivos, icono + para crear archivo, selector de funciones, Ejecutar, Depurar, registro de ejecución, Activadores (reloj) y Ejecuciones. Abre macros.gs (nombre puede variar) y lee el código grabado. No borres las macros existentes. Apps Script se basa en JavaScript y trabaja con servicios de Google.",
        "Apps Script · esquema",
        "Archivos|macros.gs / Código.gs",
        "Selector|Función",
        "Ejecutar|▶",
        "Registro|Salida y errores",
        "Activadores|Reloj",
        "@script"
      ],
      [
        "Crea una función de prueba",
        "Pulsa + junto a Archivos → Secuencia de comandos y crea PruebaCD. Escribe la función del ejemplo que sigue. Guarda; en el selector elige saludarControlData y pulsa Ejecutar. Abre Registro de ejecución y comprueba Hola, OfiCentro. No hace falta publicar como aplicación web.",
        "Apps Script · código",
        "Código|function saludarControlData() { Logger.log(\"Hola, OfiCentro\"); }",
        "Selector|saludarControlData",
        "Salida esperada|Hola, OfiCentro"
      ]
    ],
    "Macro grabada, prueba de referencias y función con registro de ejecución."
  ],
  [
    "Automatización",
    "Sistema automático de informes",
    "https://sheets.google.com/",
    "Apps Script / Gmail",
    [
      [
        "Instala el script del proyecto",
        "Desde tu archivo Sheets abre Extensiones → Apps Script. En Archivos pulsa + → Secuencia de comandos; nombra ControlData. Abre el recurso Código completo, copia todo ControlData.txt y reemplaza únicamente el contenido del nuevo archivo ControlData.gs. Conserva macros.gs. Guarda. Comprueba que el archivo contiene prepararControlData, generarInforme y enviarInforme.",
        "Apps Script · archivos",
        "macros.gs|Conservar",
        "ControlData.gs|Pegar código completo",
        "Guardar|Ctrl+S",
        "@code"
      ],
      [
        "Prepara la configuración",
        "En el selector de funciones elige prepararControlData → Ejecutar. Si aparece Revisar permisos, selecciona tu cuenta y lee los accesos solicitados; continúa solo si reconoces tu propio script. El script guarda el ID de tu hoja, fija la zona Bogotá y crea Config. Regresa a Sheets. En B2 escribe tu propio correo; B3 conserva 2026-11-30 para prueba; B4 permanece NO. La cuenta institucional puede bloquear permisos: usa una cuenta gratuita autorizada o documenta el bloqueo.",
        "Config",
        "B2|Tu correo propio",
        "B3|2026-11-30",
        "B4|NO",
        "@script"
      ],
      [
        "Entiende y ejecuta el procesamiento",
        "En Apps Script selecciona generarInforme → Ejecutar. El código lee Limpia, Captura, Productos y Metas; valida campos, separa duplicados/conflictos, calcula ventas, recaudo, costos, utilidad y compara metas. Crea Consolidado, ValidacionScript e Informe sin alterar las hojas originales. Abre Registro de ejecución y después Informe en Sheets. No envía correos todavía. Comprueba que los registros del periodo son los de la semana de prueba.",
        "Flujo del script",
        "Limpia + Captura|Entradas",
        "normalizarCD_|Validar",
        "generarInforme|Consolidar y calcular",
        "Informe|Resumen semanal"
      ],
      [
        "Verifica y conecta el informe",
        "Comprueba totales de Informe contra Limpia y las dos respuestas de Forms; revisa ValidacionScript. Si hay diferencia, verifica fecha, estado e IDs. En Data Studio edita la fuente de datos o crea una nueva fuente Google Sheets con Consolidado; reemplaza la fuente de los gráficos manteniendo los mismos campos. Añade un nuevo registro válido a Captura mediante Forms y ejecuta generarInforme nuevamente. Comprueba que Consolidado y el informe reflejan el cambio al actualizar la fuente.",
        "Prueba de integración",
        "Formulario|Nuevo ID",
        "Consolidado|Una fila por ID válido",
        "Informe|Semana definida",
        "Data Studio|Actualizar datos"
      ],
      [
        "Envía una prueba real",
        "Solo cuando el informe sea correcto, cambia Config!B4 a SI y confirma que B2 es tu propio correo. En Apps Script elige enviarInforme y Ejecutar. Revisa las autorizaciones de envío, el registro y la bandeja de entrada. El correo incluye ventas, utilidad, porcentaje de meta, alertas por sede y enlace privado. Repite la ejecución: la propiedad de semana enviada evita un segundo envío normal. Si falla, revisa Ejecuciones, permisos y cuota; no compartas datos privados.",
        "Gmail · vista previa",
        "Asunto|ControlData · Informe 2026-11-30",
        "Contenido|Ventas, utilidad y alertas",
        "Destinatario|Tu correo",
        "@mail"
      ],
      [
        "Programa el envío semanal",
        "En Config borra B3 para usar automáticamente la última semana completa; conserva SI solo si autorizas el envío. En Apps Script → Activadores (reloj) → Añadir activador. Función enviarInforme; implementación Head; origen Según tiempo; temporizador semanal; lunes; franja de mañana disponible. Verifica zona horaria en Configuración del proyecto. Guarda y autoriza. Se ejecuta en la nube con la cuenta que lo crea; el horario exacto puede variar. No crees activadores duplicados.",
        "Activadores · esquema",
        "Función|enviarInforme",
        "Origen|Según tiempo",
        "Frecuencia|Semanal, lunes",
        "Comprobar|Una fila de activador",
        "@trigger"
      ],
      [
        "Prueba, entrega y transfiere",
        "Para evitar envíos durante revisión, vuelve B4 a NO y elimina el activador cuando termine el ejercicio. Entrega el archivo Sheets, cuaderno, auditoría, informe interactivo, macro, script, evidencia de correo propio y captura del activador. Explica cómo adaptar sedes, productos, metas y validaciones a tu proyecto. El nivel gratuito tiene cuotas y políticas de cuenta; no requiere contratar un plan.",
        "Producto final",
        "Captura|Forms",
        "Procesamiento|Sheets + Colab",
        "Visualización|Data Studio",
        "Automatización|Apps Script → correo",
        "@quota"
      ]
    ],
    "Sistema funcional, correo de prueba y evidencia del activador; desactívalo al finalizar."
  ]
];
