window.CLASIFICABOT_LESSONS=[
  [
    "TIC y transformación digital",
    "La fábrica y la necesidad",
    "https://www.tinkercad.com/",
    "Tinkercad",
    [
      [
        "¿Qué vamos a resolver?",
        "Empaques Nova es una fábrica ficticia que revisa el tamaño de sus cajas. Hoy un operario separa las cajas demasiado altas a mano. El reto es diseñar una estación que detecte una caja, decida si cumple la altura permitida y mueva una compuerta para desviarla a revisión. El operario sigue supervisando; el prototipo no controla una máquina real.",
        "Estación de clasificación",
        "Caja normal|Continúa recto",
        "Caja alta|Se dirige a revisión",
        "Operario|Supervisa",
        "@plant"
      ],
      [
        "¿Qué es un robot?",
        "Un sistema robótico combina entradas (sensores), procesamiento (placa controladora) y salidas (actuadores). Una caja alta deja menos espacio entre su parte superior y el sensor de techo. El programa interpreta esa distancia; un servomotor gira la compuerta. Prueba el simulador de esta página con 40 cm (zona libre), 20 cm (caja normal), 40 cm y 8 cm (caja alta). No hay una cinta real moviéndose en Tinkercad Circuits.",
        "Del dato a la acción",
        "Entrada|Sensor de distancia",
        "Procesamiento|Arduino",
        "Salida|Servomotor",
        "@sim"
      ],
      [
        "TIC y evolución",
        "En Google Docs crea una ficha de la empresa con el proceso manual actual y el proceso automatizado propuesto. Identifica hardware (placa, sensor, motor), software (programa), datos (distancia y estado), red y personas. Compara el registro en papel, el registro digital y el sistema conectado. Explica qué mejora cada etapa y qué costo o dificultad introduce.",
        "Sistema informático",
        "Hardware|Componentes físicos",
        "Software|Reglas de control",
        "Datos|Distancia y resultado",
        "Personas|Operario y supervisor",
        "@docs"
      ],
      [
        "Aplica a tu empresa",
        "No tienes que fabricar una máquina de cajas. Elige una necesidad concreta: un dispensador, un depósito que se llena, un almacén frío, una puerta automática o un invernadero. Escribe qué necesita detectar tu sistema, qué decisión debe tomar, qué acción ejecutará y quién supervisa. No propongas sustituir personas sin analizar riesgos y accesibilidad.",
        "Plantilla de necesidad",
        "Detectar|¿Qué variable?",
        "Decidir|¿Qué regla?",
        "Actuar|¿Qué salida?",
        "Comunicar|¿A quién?",
        "@catalog"
      ]
    ],
    "Ficha de necesidad de tu empresa, usuario, entradas, decisión y salidas. Explica brecha digital y una medida de inclusión."
  ],
  [
    "TIC y transformación digital",
    "Primeros pasos en Tinkercad",
    "https://www.tinkercad.com/",
    "Tinkercad",
    [
      [
        "Ingresa desde cero",
        "Abre Tinkercad en un computador con navegador. Pulsa Iniciar sesión o Registrarse (Sign up / Join now). Usa una cuenta gratuita autorizada por tu institución; si tienes un código de clase, entra como estudiante. No descargues programas ni ingreses datos de pago. En el panel principal abre Diseños (Designs) → Crear → Diseño 3D. Los nombres pueden variar por idioma.",
        "Panel de Tinkercad",
        "Diseños|Proyectos guardados",
        "Diseño 3D|Construir objetos",
        "Circuitos|Simular electrónica",
        "Codeblocks|Modelado con bloques",
        "@tink"
      ],
      [
        "Reconoce el editor 3D",
        "Localiza el plano de trabajo azul, el cubo de vista superior izquierda, la columna de formas básicas a la derecha, los controles de zoom y la barra superior. Arrastra una caja al plano. Usa el cubo de vista para mirar desde arriba, de frente y en perspectiva. Selecciona la caja; verás tiradores para cambiar ancho, largo y altura. Pulsa los números de dimensión para escribir medidas exactas en milímetros.",
        "Editor 3D · esquema",
        "Cubo de vistas|Girar la cámara",
        "Plano de trabajo|Ubicar las piezas",
        "Formas básicas|Caja y cilindro",
        "Tiradores|Cambiar dimensiones",
        "@model"
      ],
      [
        "Ensaya las herramientas",
        "Selecciona tu caja: ancho 40 mm, largo 30 mm y altura 20 mm. Ctrl+D duplica; Delete elimina; Ctrl+Z deshace. Arrastra el tirador negro superior para elevar. Crea una segunda caja, selecciónala junto a la primera con Shift y usa Alinear para observar los centros. Prueba Agrupar y Desagrupar. El modo Hueco (Hole) resta material al agrupar con un sólido: ensáyalo en una copia.",
        "Práctica de herramientas",
        "Caja sólida|40 × 30 × 20 mm",
        "Duplicar|Ctrl+D",
        "Alinear|Centros",
        "Hueco + sólido|Perforación",
        "@model"
      ],
      [
        "Guarda y comparte",
        "Pulsa el nombre del diseño para renombrarlo Ensayo_TuEquipo. El guardado suele ser automático. Regresa al panel y reabre el diseño. Para entregar, utiliza la opción de compartir disponible o captura de pantalla sin datos personales. Conserva el diseño privado salvo indicación docente. Modelar no es simular la electrónica: son dos espacios diferentes.",
        "Proyecto guardado",
        "Nombre|Ensayo_TuEquipo",
        "Diseño 3D|Representación física",
        "Circuitos|Comportamiento eléctrico",
        "@tink"
      ]
    ],
    "Diseño de ensayo con dos formas, una perforación y captura de las vistas. Identifica cuatro elementos de la interfaz."
  ],
  [
    "TIC y transformación digital",
    "Maqueta de la estación",
    "https://www.tinkercad.com/",
    "Tinkercad 3D",
    [
      [
        "Diseña antes de montar",
        "Abre un diseño nuevo llamado ClasificaBot_3D. En esta maqueta usaremos escala ilustrativa 1:5: 1 cm real representa 2 mm del modelo. La banda mide 180 × 65 × 8 mm. La cara del sensor quedará a 80 mm sobre la banda, equivalente a 40 cm. Las cajas de ejemplo medirán 40 mm (20 cm) y 64 mm (32 cm) de altura. El sensor simulado mide el espacio que queda hasta la caja, no su altura directamente.",
        "Boceto de dimensiones",
        "Sensor sobre banda|80 mm de separación",
        "Caja normal|40 mm de alto",
        "Caja alta|64 mm de alto",
        "Límite|24 mm de espacio / 12 cm reales",
        "@plant"
      ],
      [
        "Construye la base",
        "Arrastra una caja y edita sus dimensiones: 180 × 65 × 8 mm. Ponle gris. Añade dos cajas estrechas de 180 × 4 × 6 mm junto a los bordes largos, súbelas 8 mm. Añade un segundo rectángulo de 60 × 65 × 8 mm junto a la salida como zona de revisión. Gira la vista superior para comprobar que las piezas no se superponen accidentalmente.",
        "Base y ruta",
        "Banda|180 × 65 × 8",
        "Guías|180 × 4 × 6",
        "Zona de revisión|60 × 65 × 8",
        "@model"
      ],
      [
        "Monta el pórtico",
        "Añade dos cajas verticales de 8 × 8 × 90 mm a ambos lados de la banda y una viga de 80 × 12 × 8 mm arriba. Eleva la viga con el tirador de altura hasta que su parte inferior quede en z=94 mm aproximadamente. Añade un bloque sensor 24 × 14 × 6 mm debajo (cara inferior z=88 mm). Como la banda termina en z=8 mm, la separación es 80 mm. Usa vista frontal para comprobar.",
        "Pórtico y sensor",
        "Columnas|8 × 8 × 90",
        "Viga|80 × 12 × 8",
        "Cara del sensor|z=88 mm",
        "Banda|z=8 mm",
        "@plant"
      ],
      [
        "Construye las dos cajas y la compuerta",
        "Arrastra dos cajas, cada una de 32 × 32 mm de base. Alturas: 40 y 64 mm. Elévadas 8 mm para colocarlas sobre la banda; usa colores distintos. Añade un cilindro de 12 mm de diámetro y 12 mm de alto como representación del eje del servo; coloca una caja de 42 × 5 × 12 mm junto al eje como brazo de la compuerta. Duplica la maqueta para mostrar brazo a 0° y 90° usando el tirador de rotación. No estás programando movimiento físico en el editor 3D.",
        "Maqueta",
        "Caja normal|40 mm",
        "Caja alta|64 mm",
        "Compuerta|0° / 90°",
        "@plant"
      ],
      [
        "Comprueba y adapta",
        "Exporta STL si deseas conservar la geometría, sin necesidad de imprimir. Haz dos capturas: recorrido normal y recorrido de revisión. Ahora modela el objeto de tu empresa: depósito, puerta, dispensador o dispositivo de aviso. Dibuja dónde iría el sensor y qué elemento se movería. Si tu solución solo necesita alertar, sustituye la compuerta por una señal.",
        "Tu propia maqueta",
        "Espacio|Ubicación del sensor",
        "Acción|Salida o mecanismo",
        "Evidencia|Vista superior y frontal",
        "@model"
      ]
    ],
    "Maqueta 3D de referencia y boceto inicial del dispositivo propio. Explica la medida del sensor."
  ],
  [
    "TIC y transformación digital",
    "Nube, IoT, IA y ciudadanía digital",
    "https://docs.google.com/",
    "Google Docs",
    [
      [
        "Mapa de tecnologías",
        "Abre un documento compartido. Dibuja la secuencia sensor → placa → actuador, y añade una rama placa → red → servicio en nube → supervisor. El control local funciona sin Internet; IoT significa que un dispositivo intercambia información mediante una red. Identifica nube (documentos y servicio remoto), análisis (eventos), IA (predicción con datos) y blockchain (registro distribuido, no necesario para este prototipo).",
        "Arquitectura",
        "Control local|Funciona sin red",
        "IoT|Datos a distancia",
        "Nube|Servicio remoto",
        "IA|Modelo que aprende de datos",
        "@arch"
      ],
      [
        "De la fábrica a una ciudad inteligente",
        "Piensa cómo el mismo principio ayuda a un contenedor de residuos lleno, un parqueadero ocupado o un depósito de agua. Consulta un recurso oficial de Gobierno Digital. Identifica qué información sería útil para el servicio ciudadano, quién debe acceder, cómo autenticarse y qué sistemas deben intercambiar datos (interoperabilidad). No conviertas la fábrica ficticia en un servicio estatal real. Distingue el antecedente Gobierno en Línea de la política de Gobierno Digital; consulta gov.co y un servicio público aplicable a tu caso, sin realizar trámites reales.",
        "Smart city",
        "Sensor|Nivel u ocupación",
        "Datos|Estado y fecha",
        "Interoperabilidad|Formato acordado",
        "Autenticación|Usuario autorizado",
        "@gov"
      ],
      [
        "Humanismo digital y brecha",
        "Describe quién puede quedar excluido por conectividad, idioma, discapacidad o falta de habilidades. Diseña una alerta que combine texto y color, instrucciones breves y alternativa manual. Incluye derechos digitales, privacidad, bienestar, alfabetización y autoría; no uses vigilancia de trabajadores ni datos sensibles para el ejemplo. Explica por qué una persona debe poder revisar y detener el proceso.",
        "Diseño inclusivo",
        "Accesibilidad|Texto además del color",
        "Privacidad|Datos mínimos",
        "Control humano|Revisión manual",
        "Bienestar|No vigilar personas"
      ],
      [
        "Comprueba la integridad de datos",
        "Blockchain registra datos encadenados y distribuidos entre participantes. En el laboratorio de huellas, modifica un evento y pulsa calcular: cambia su SHA-256 y la del bloque siguiente. Esta práctica solo muestra encadenamiento de hashes, no es blockchain real ni incluye consenso. En una empresa, una base de datos con auditoría puede bastar; justifica cuándo necesitarías registros compartidos entre organizaciones.",
        "Integridad",
        "Hash|Huella del registro",
        "Cadena|Vincula huellas",
        "Blockchain|Requiere red y consenso",
        "@hash"
      ]
    ],
    "Diagrama tecnológico y tres decisiones de inclusión, ciudadanía digital y privacidad."
  ],
  [
    "Herramientas TIC en el trabajo",
    "Componentes: de qué sirven a cómo se conectan",
    "https://www.tinkercad.com/",
    "Tinkercad Circuits",
    [
      [
        "Entra a Circuitos",
        "Regresa al panel de Tinkercad. Pulsa Crear → Circuito (Circuits → Create new Circuit). Renombra ClasificaBot_Circuito. Ubica área de montaje, panel Componentes, buscador, botón Código y botón Iniciar simulación. Busca Arduino Uno R3 y arrástralo al área. Esta placa es el pequeño computador que lee y decide.",
        "Editor de circuitos · esquema",
        "Componentes|Buscar y arrastrar",
        "Código|Reglas de la placa",
        "Iniciar simulación|Probar",
        "Arduino UNO|Controlador",
        "@tink"
      ],
      [
        "Explora el catálogo",
        "Selecciona Todos (All) si el buscador no muestra el componente. Busca sensor ultrasónico de distancia de cuatro pines, Micro Servo, sensor de temperatura TMP36, fotoresistencia, sensor PIR, potenciómetro, pulsador, LED y zumbador piezoeléctrico. Lee la etiqueta de cada pin al pasar el cursor. El catálogo puede variar; si un sensor no aparece, usa el equivalente indicado en el catálogo del taller. No tienes que montar todos.",
        "Componentes de entrada y salida",
        "Sensor|Detecta una variable",
        "Actuador|Realiza una acción",
        "Placa|Interpreta",
        "@catalog"
      ],
      [
        "Aprende solo cuatro ideas",
        "5V alimenta, GND es el retorno común, un pin digital transmite o recibe una señal y uno analógico lee un valor variable. El cable rojo suele representar alimentación; negro, GND; otros colores, señales. Los números D6 o D7 identifican puntos de conexión; no representan voltajes. Detén la simulación antes de modificar cables. Solo montaremos circuitos virtuales de baja tensión, no instalaciones físicas.",
        "Conexiones básicas",
        "5V|Alimentación",
        "GND|Retorno común",
        "Digital|Señal",
        "Analógico|Valor variable",
        "@wiring"
      ],
      [
        "Selecciona para tu empresa",
        "Usa la tabla interactiva de componentes del taller. Elige un sensor y un actuador adecuados para tu problemática y comprueba si están en el catálogo de Tinkercad. Si necesitas humedad ambiental, no confundas el sensor TMP36 (temperatura) ni el potenciómetro (entrada manual) con un sensor real de humedad; el potenciómetro puede representar un valor simulado. Si el sensor no existe, documenta la limitación y una alternativa virtual.",
        "Selección",
        "Necesidad|Variable medible",
        "Entrada|Sensor elegido",
        "Salida|Actuador elegido",
        "Verificación|Disponible o representado",
        "@catalog"
      ],
      [
        "Tu primer circuito con bloques",
        "Crea un circuito de ensayo separado, llamado LED_prueba. Arrastra Arduino Uno, un LED y una resistencia. Selecciona la resistencia: 220 Ω. Conecta D4 → resistencia → ánodo del LED (pata larga); cátodo → GND. Pulsa Código → Bloques. En Salida arrastra establecer pin digital 4 en HIGH; en Control agrega esperar 1 segundo; pin 4 LOW; esperar 1 segundo. Inicia simulación. El LED parpadea. Cambia el tiempo a 0,5 s y comprueba. En Bloques + Texto, si aparece, compara la instrucción generada digitalWrite con el bloque. No borres el circuito de ClasificaBot.",
        "Bloques · primer programa",
        "Salida|D4 HIGH",
        "Control|Esperar 1 segundo",
        "Salida|D4 LOW",
        "Control|Esperar 1 segundo",
        "@blocks",
        "@led"
      ]
    ],
    "Lista de componentes propios con función, disponibilidad y una razón de selección."
  ],
  [
    "Herramientas TIC en el trabajo",
    "Detectar: sensor ultrasónico",
    "https://www.tinkercad.com/",
    "Tinkercad Circuits",
    [
      [
        "¿Cómo mide?",
        "El sensor ultrasónico envía un pulso sonoro y espera el eco. Cuanto más cerca está la caja, menor es la distancia. La placa ordena el pulso por TRIG y recibe el retorno por ECHO. No necesitamos calcular ondas: el código de práctica devuelve centímetros. Con 40 cm la zona está libre; 20 cm significa caja normal; 8 cm, caja alta.",
        "Sensor ultrasónico",
        "VCC|Alimentación",
        "TRIG|Envío del pulso",
        "ECHO|Retorno",
        "GND|Tierra",
        "@sensor"
      ],
      [
        "Conecta cuatro cables",
        "En el circuito agrega el sensor de cuatro pines (no el de tres pines). Haz clic en VCC y luego en 5V del Arduino; elige rojo. GND → GND, negro. TRIG → digital 7, azul. ECHO → digital 6, morado. Haz clic en un cable para cambiar su color. Confirma los nombres de los pines antes de iniciar; si el sensor es de tres pines, sustitúyelo por el de cuatro.",
        "Montaje guiado",
        "VCC|Arduino 5V",
        "GND|Arduino GND",
        "TRIG|D7",
        "ECHO|D6",
        "@sensor"
      ],
      [
        "Lee el sensor con bloques",
        "En el circuito del sensor pulsa Código → Bloques. Busca en Entrada el bloque para leer distancia ultrasónica; selecciona trigger 7 y echo 6. En Variables crea distancia; asigna la lectura en centímetros a distancia. En Salida agrega imprimir distancia en monitor serie, espera 0,3 s. Si tu versión no ofrece el bloque de cuatro pines, usa el código preparado «Sensor: lectura»: cambia a Texto, pega el archivo entero. Inicia simulación, abre Monitor serie, pulsa el sensor y mueve el objetivo para ensayar 40, 20 y 8 cm.",
        "Lectura del sensor",
        "Entrada|Distancia ultrasónica TRIG 7 ECHO 6",
        "Variables|distancia",
        "Salida|Imprimir distancia",
        "Control|Esperar 0,3 s",
        "@blocks",
        "@sensorcode"
      ],
      [
        "Comprueba con tu propia entrada",
        "Registra tres lecturas y compáralas con las del simulador del taller. Si aparece cero o -1, revisa cables y selección de sensor. Explora en un circuito separado un sensor alternativo para tu necesidad usando un circuito inicial de Tinkercad o su documentación oficial. Un potenciómetro permite ensayar valores analógicos sin comprar un sensor.",
        "Prueba de entrada",
        "Zona libre|40 cm",
        "Normal|20 cm",
        "Alta|8 cm",
        "@sim"
      ]
    ],
    "Circuito de sensor funcionando y tres lecturas registradas; variable equivalente en el proyecto propio."
  ],
  [
    "Herramientas TIC en el trabajo",
    "Actuar: servomotor y decisiones",
    "https://www.tinkercad.com/",
    "Tinkercad Circuits",
    [
      [
        "¿Qué es un servomotor?",
        "Es un motor que puede llevar un brazo a un ángulo determinado. A diferencia de un motor de giro continuo, aquí queremos dos posiciones: 0° para dejar pasar y 90° para desviar. En el modelo virtual el brazo gira; la caja no viaja automáticamente por una banda. Usa el simulador para observar el cambio de ruta.",
        "Movimiento",
        "0°|Paso normal",
        "90°|Desvío",
        "@sim"
      ],
      [
        "Conecta el servo",
        "Detén la simulación. Busca Micro Servo y arrástralo. Conecta alimentación roja a 5V, tierra negra o marrón a GND, señal naranja a D9 del Arduino. Lee los nombres de los terminales: el color ayuda pero no sustituye la etiqueta. No conectes el servo a un pin digital como alimentación. En esta simulación no necesitamos una fuente real independiente.",
        "Servo · conexiones",
        "Alimentación|5V",
        "Tierra|GND",
        "Señal|D9",
        "@servo"
      ],
      [
        "Prueba el movimiento",
        "En Código → Bloques busca en Salida girar servo (pin 9) a 0 grados; añade espera de 1 segundo, giro a 90 grados y espera de 1 segundo. Si el bloque no está disponible, cambia a Texto y pega «Servo: prueba de movimiento». Guarda el código del sensor antes de reemplazarlo. Inicia simulación: debe alternar entre posiciones. Cambia 90 por 45 y observa. Detén antes de integrar.",
        "Bloques · servo",
        "Salida|Servo 9 → 0°",
        "Control|Esperar 1 s",
        "Salida|Servo 9 → 90°",
        "Control|Esperar 1 s",
        "@blocks",
        "@servocode"
      ],
      [
        "Expresa la regla sin programar",
        "Antes de integrar, escribe en lenguaje natural: si la distancia es menor o igual a 12 cm y al menos 2 cm, desviar; si es mayor a 12 y menor o igual a 30, aceptar; si supera 30, esperar. Una lectura inválida no se cuenta. El robot debe contar una caja solo cuando antes hubo zona libre. Prueba las situaciones con los botones del simulador. El código completo vendrá preparado.",
        "Regla",
        "d > 30|Esperar",
        "12 < d ≤ 30|Aceptar",
        "2 ≤ d ≤ 12|Desviar",
        "@sim"
      ]
    ],
    "Servo probado y regla de decisión propia en lenguaje natural."
  ],
  [
    "Herramientas TIC en el trabajo",
    "Integra y prueba el robot",
    "https://www.tinkercad.com/",
    "Tinkercad Circuits",
    [
      [
        "Ensamble mínimo",
        "Mantén las siete conexiones del sensor y servo. Las señales LED son opcionales: si quieres incorporarlas, añade dos LED y dos resistencias de 220 Ω. Para cada LED, conecta D4 (verde) o D5 (rojo) → resistencia → ánodo (pata positiva), cátodo → GND. Ajusta el valor de resistencia a 220 Ω en propiedades. Si omites los LED, el servo y monitor serie siguen mostrando el resultado.",
        "Circuito completo",
        "Sensor|D7 y D6",
        "Servo|D9",
        "LED opcional|D4 y D5",
        "@wiring"
      ],
      [
        "Construye primero la decisión",
        "En Código → Bloques, crea distancia y lee el sensor en cada repetición. Con bloques de Control y Matemáticas, añade si / si no: si distancia > 30, servo 0 y luces apagadas; si no, si distancia >= 2 y distancia <= 12, servo 90 y LED rojo encendido/verde apagado; si no, si distancia >12 y <=30, servo 0 y LED verde encendido/rojo apagado; en otro caso servo 90 y rojo encendido, no cuentes la lectura. Prueba 40 → 20 → 40 → 8. Los bloques clasifican continuamente; el código siguiente agrega conteos y estabilización.",
        "Bloques · decisiones",
        "Leer|distancia",
        "Si >30|Esperar",
        "Si 2 a 12|Desviar",
        "Si >12 a 30|Aceptar",
        "@blocks",
        "@sim"
      ],
      [
        "Carga el programa preparado",
        "Detén simulación. Descarga Arduino_UNO.txt, ábrelo y copia el contenido completo en Código → Texto. Inicia simulación. No tienes que escribirlo desde cero. Identifica las primeras líneas: TRIG/ECHO/SERVO indican conexiones; LIMITE y PRESENCIA son las reglas en centímetros. El bloque setup prepara la placa y loop repite la lectura. No cambies pines sin cambiar también los cables.",
        "Programa",
        "setup()|Preparación",
        "loop()|Repetición",
        "LIMITE=12|Cajas altas",
        "PRESENCIA=30|Zona libre",
        "@uno"
      ],
      [
        "Ejecuta una prueba guiada",
        "En el sensor ajusta 40 cm durante un segundo; luego 20 cm durante un segundo. Monitor serie debe mostrar Aceptada y el brazo a 0°. Mantén 20 cm: no debe contar dos veces. Vuelve a 40 cm y después baja a 8 cm: Desviada y brazo a 90°. La lectura se estabiliza durante tres muestras. Usa el archivo Pruebas.csv para completar casos de frontera. Si el simulador reinicia, los contadores se reinician.",
        "Validación",
        "40 → 20|Aceptada",
        "20 sostenido|No duplica",
        "40 → 8|Desviada",
        "12|Desviada",
        "@sim",
        "@tests"
      ],
      [
        "Adapta tu prototipo",
        "Duplica el circuito antes de cambiarlo. Para otra altura modifica LIMITE con la nueva distancia mínima; para otras variables formula una regla equivalente (temperatura, luz, presencia). Si eliges un sensor diferente, empieza por su circuito de ejemplo y cambia la acción; no basta con pegar el código ultrasónico en un sensor distinto. En equipos, compartan una hoja de pruebas y tareas en Sheets.",
        "Transferencia",
        "Entrada|Tu variable",
        "Umbral|Tu criterio",
        "Salida|Tu acción",
        "Pruebas|Normal, límite, fallo",
        "@catalog"
      ]
    ],
    "Circuito funcionando, capturas de dos resultados, tabla de pruebas y propuesta de adaptación."
  ],
  [
    "Habilidades digitales para el trabajo",
    "Información y comunicación empresarial",
    "https://sheets.google.com/",
    "Google Sheets",
    [
      [
        "Organiza registros",
        "Crea una hoja ClasificaBot_Eventos. En Archivo → Importar → Subir selecciona Eventos_ejemplo.csv, inserta una hoja nueva. Renombra Eventos. Los cuatro registros son simulados; sustitúyelos o añade los resultados de tu monitor serie, manteniendo ID único. Define columnas ID, distancia_cm, resultado, aceptadas, desviadas. No sumes los contadores acumulados: cuenta la columna resultado. Agrega una columna Sesión y distingue registros de ejemplo de registros de tu circuito.",
        "Sistema de información",
        "ID|Identificador de evento",
        "distancia_cm|Dato medido",
        "resultado|Aceptada / Desviada",
        "@events"
      ],
      [
        "Genera información útil",
        "En otra hoja escribe =COUNTIF(Eventos!C2:C;\"Desviada\") y =COUNTIF(Eventos!C2:C;\"Aceptada\"). Si tienes funciones traducidas, usa CONTAR.SI. Divide las desviadas por la suma de aceptadas y desviadas para obtener la proporción. En los datos de ejemplo debe ser 50%. Selecciona los dos conteos y crea Insertar → Gráfico de columnas. Esto es una pequeña muestra, no Big Data; explica qué cambiaría con millones de registros.",
        "Indicadores",
        "Aceptadas|2",
        "Desviadas|2",
        "Tasa de revisión|50%",
        "@sheets"
      ],
      [
        "Comunica al supervisor",
        "En Docs redacta una alerta breve: evento, variable, umbral, acción tomada y responsable de revisión. Usa texto además del color. Compártela con un compañero con permiso de comentar. Organiza una reunión de prueba y asigna quién opera, quién verifica y quién documenta. CRM y comunicación interna sirven para seguir casos; no hace falta contratar una plataforma.",
        "Alerta de ejemplo",
        "Evento|Caja alta",
        "Dato|8 cm",
        "Acción|Desviar a revisión",
        "Responsable|Supervisor",
        "@docs"
      ],
      [
        "Diseña un sistema de información",
        "En otra pestaña de Sheets crea Estaciones con ID, ubicación y estado. En Eventos añade columna EstacionID y Sesion, porque el ID de eventos vuelve a empezar al reiniciar la placa. Relaciona una estación con muchos eventos. Calcula cuántas mediciones producirían diez estaciones a una lectura por segundo: 864000 al día. Explica volumen, velocidad y variedad; no llames Big Data a cuatro filas.",
        "Datos empresariales",
        "Estaciones|ID único",
        "Eventos|Sesión + estación + ID",
        "Relación|1 a muchos",
        "Big Data|Volumen, velocidad y variedad"
      ]
    ],
    "Hoja de eventos, gráfico y formato de alerta. Identifica un canal de comunicación interna."
  ],
  [
    "Habilidades digitales para el trabajo",
    "Curación de información y documentación",
    "https://docs.google.com/",
    "Google Docs",
    [
      [
        "Busca y verifica",
        "Abre la guía oficial Tinkercad y su colección Circuits. Busca la función del componente elegido. Guarda tres enlaces: fabricante o plataforma, manual o documentación y una referencia adicional pertinente. Para cada uno anota autor, fecha si consta, evidencia de utilidad y licencia. No supongas que un tutorial antiguo coincide con la interfaz actual.",
        "Ficha de fuentes",
        "Fuente|Autor y enlace",
        "Verificación|Fecha y pertinencia",
        "Uso|Decisión técnica",
        "@tink"
      ],
      [
        "Construye una ficha técnica",
        "En Docs inserta una tabla con objetivo, usuario, componente, variable, umbral, actuación, evidencia y limitaciones. Añade tu captura de la maqueta y del circuito con pie descriptivo. Separa hechos medidos, simulados y propuestas. Usa títulos y texto alternativo de imágenes donde esté disponible. Guarda en una carpeta compartida con permisos mínimos.",
        "Ficha técnica",
        "Maqueta|Geometría",
        "Circuito|Prueba funcional",
        "Límite|Solo simulación",
        "@docs"
      ],
      [
        "Planifica en equipo",
        "En Sheets crea una hoja Tareas con columnas actividad, responsable, fecha, estado y evidencia. Añade maquetar, probar sensor, integrar control, revisar datos y documentar. Usa una lista desplegable (Datos → Validación de datos) para Pendiente, En proceso, Terminado. Cada miembro actualiza su tarea. Decide qué publicar y qué mantener privado.",
        "Tablero de equipo",
        "Actividad|Responsable",
        "Estado|Desplegable",
        "Evidencia|Enlace",
        "@sheets"
      ],
      [
        "Colabora y versiona",
        "En Drive crea carpeta del proyecto con Diseño, Circuitos, Datos, Fuentes y Evidencias. En Compartir elige acceso restringido y permisos adecuados. En Sheets crea tablero de tareas con estado y responsable. En Meet abre una reunión de prueba si tu cuenta lo permite, comparte pantalla y registra los acuerdos en Docs. No necesitas adquirir licencias.",
        "Colaboración",
        "Drive|Carpetas y permisos",
        "Sheets|Tareas",
        "Meet|Revisión",
        "Docs|Acta",
        "@drive"
      ]
    ],
    "Ficha técnica con tres fuentes verificadas y tablero colaborativo actualizado."
  ],
  [
    "Habilidades digitales para el trabajo",
    "Presencia digital y propuesta de valor",
    "https://sites.google.com/",
    "Google Sites",
    [
      [
        "Diseña una página de demostración",
        "Abre Google Sites con tu cuenta, pulsa Crear sitio en blanco. Localiza pestañas Insertar, Páginas y Temas, lienzo y botón Vista previa. Nombra el sitio ClasificaBot – Demostración. Inserta título, imagen de maqueta y un párrafo: problema, solución y beneficio verificable. Mantén la página como borrador o comparte solo con el docente.",
        "Google Sites · esquema",
        "Insertar|Texto e imágenes",
        "Páginas|Secciones",
        "Vista previa|Escritorio y móvil",
        "@sites"
      ],
      [
        "Comunicación comercial responsable",
        "Añade sección Cómo funciona con tres pasos y una ficha de alcance. Presenta una estimación de beneficios como hipótesis, no afirmes ahorro medido. Diseña un formulario de consulta ficticio con Google Forms sin recolectar información personal real. Explica diferencia entre una demostración, comercio electrónico y una transacción; no solicites pagos. Define un plazo razonable de respuesta y qué datos mínimos necesitaría un CRM.",
        "Propuesta",
        "Valor|Menos revisión repetitiva",
        "Contacto|Consulta simulada",
        "Privacidad|Datos mínimos",
        "@forms"
      ],
      [
        "Marca, SEO y reputación",
        "Escribe un título descriptivo, texto alternativo de imágenes y tres palabras clave relevantes. SEO ayuda a mejorar la visibilidad orgánica; SEM usa anuncios pagados (solo concepto, no contratar). Diseña una publicación de red social en Docs, responde a una consulta ficticia y define indicadores de alcance o conversión que medirías. No inventes visitas ni resultados de analítica. El sitio debe indicar que es un prototipo académico.",
        "Presencia digital",
        "SEO|Contenido claro",
        "SEM|Concepto, sin gasto",
        "Reputación|Respuesta verificable",
        "Analítica|Indicadores propuestos",
        "@sites"
      ],
      [
        "Monitorea y responde",
        "En Google Alerts crea una alerta gratuita de un término técnico relacionado con tu empresa si tu cuenta lo permite. Revisa la calidad de los resultados y elimina la alerta cuando finalice el ejercicio. Define un tiempo objetivo de respuesta a una consulta y registra tres consultas ficticias en una hoja con ID, canal, fecha, estado y responsable. No actives anuncios SEM ni pagos reales.",
        "Reputación y CRM",
        "Alertas|Monitoreo opcional",
        "CRM|Seguimiento de solicitudes",
        "Tiempo de respuesta|Indicador",
        "SEM|Solo simulación",
        "@alerts"
      ]
    ],
    "Página de demostración y mensaje comercial responsable, con una estrategia básica de reputación."
  ],
  [
    "Tendencias y desafíos",
    "IoT: del robot a un mensaje remoto",
    "https://wokwi.com/",
    "Wokwi (demostración guiada)",
    [
      [
        "¿Por qué otro simulador?",
        "Tinkercad permite probar la electrónica y el control local con Arduino. Para demostrar Wi-Fi utilizaremos una placa ESP32 virtual en Wokwi, otro simulador web. No hay conexión automática entre los dos. No tienes que volver a cablear: usaremos el archivo diagram.json preparado. En la opción gratuita, los proyectos pueden ser públicos y la simulación y conectividad tienen límites. Solo usa datos ficticios. Si no puedes conectarte, usa el modo local y registra el resultado como simulación.",
        "IoT · arquitectura",
        "Arduino|Control local",
        "ESP32|Control + Wi-Fi",
        "MQTT|Mensajes por red",
        "Supervisor|Consulta remota",
        "@arch",
        "@wokwi"
      ],
      [
        "Abre el circuito preparado",
        "Abre Wokwi y elige New Project → ESP32 (Arduino), con placa ESP32 DevKitC V4 compatible con el diagrama. Identifica panel de código a la izquierda, pestaña diagram.json, simulador a la derecha, Play y monitor serie. Abre los archivos del taller. Copia diagram.json completo a la pestaña del mismo nombre. Copia sketch.txt completo a sketch.ino. En Library Manager (+) añade ESP32Servo y PubSubClient; si aparece libraries.txt, verifica ambas líneas. Guarda tu proyecto si tienes cuenta gratuita.",
        "Wokwi · esquema",
        "diagram.json|Montaje preparado",
        "sketch.ino|Programa",
        "Library Manager|Bibliotecas",
        "Play|Iniciar simulación",
        "@wokwi",
        "@iotfiles"
      ],
      [
        "Prueba sin Internet primero",
        "En sketch.ino comprueba que const bool IOT = false; deja esta línea así. Pulsa Play. Cuando termine la compilación pulsa el sensor y cambia distancia a 40, 20, 40, 8 cm, esperando un segundo por posición. Observa el servo y el monitor serie con mensajes JSON. JSON es un formato de intercambio con nombre y valor. Si no compila, verifica bibliotecas y placa seleccionada; la prueba local en Tinkercad sigue siendo la base del proyecto.",
        "Mensaje",
        "id|Número del evento",
        "distancia_cm|Valor",
        "resultado|Aceptada / Desviada",
        "@sim",
        "@iotfiles"
      ],
      [
        "Envía un dato por red",
        "Detén Wokwi. Cambia IOT = true y sustituye el código ficticio EQUIPO por un identificador aleatorio (por ejemplo equipo-a7c92f, sin nombres). Inicia. El monitor muestra el tema MQTT completo y, si está disponible, MQTT conectado. Abre el cliente web MQTT de HiveMQ; conecta al broker público broker.hivemq.com por WebSocket TLS (puerto 8884, ruta /mqtt si se solicita), usa un Client ID distinto, y suscríbete al tema exacto que muestra Wokwi. Genera una caja después de suscribirte. Si llega el JSON, hay transmisión real por Internet entre simulación y cliente. El broker público no es privado ni apto para producción.",
        "Suscripción MQTT",
        "Tema|laprofevivy/clasificabot/tu-codigo/eventos",
        "Mensaje|JSON de prueba",
        "Red|Broker público",
        "@mqtt",
        "@iotfiles"
      ],
      [
        "Alternativa y transferencia",
        "Si la pasarela gratuita o broker está saturado, no pagues ni publiques datos reales: conserva una captura de los mensajes JSON locales y señala que no se verificó la entrega remota. Para tu empresa, describe qué mediciones enviarías, a quién y cuándo. La decisión del robot debe seguir funcionando si se pierde la conexión. No confundas el monitor serie con una conexión IoT comprobada.",
        "Transferencia IoT",
        "Mensaje|Variable + estado",
        "Red caída|Control local",
        "Evidencia|Recibido o no verificado",
        "@arch"
      ]
    ],
    "Evidencia de ejecución local y, si se logra, mensaje recibido remotamente. Alternativa documentada sin pagar."
  ],
  [
    "Tendencias y desafíos",
    "Inteligencia artificial, automatización y nuevos modelos",
    "https://docs.google.com/",
    "Google Docs",
    [
      [
        "Distingue reglas de IA",
        "ClasificaBot usa una regla fija, no inteligencia artificial. Un modelo de aprendizaje automático podría estimar anomalías a partir de mediciones y etiquetas históricas. Abre la hoja de eventos y crea tres casos adicionales ficticios: medición normal, caso límite y anomalía. Escribe qué etiqueta asignarías y por qué. No digas que entrenaste IA por definir umbrales.",
        "Regla vs. IA",
        "Umbral|Decisión explícita",
        "ML|Aprende de ejemplos",
        "Datos|Calidad y etiquetas",
        "@sheets"
      ],
      [
        "Ensayo de aprendizaje automático (opcional)",
        "Abre Teachable Machine de Google. Selecciona Get Started → Image Project → Standard image model. Crea dos clases Caja normal y Caja alta; aporta varias imágenes propias de tus maquetas desde distintos ángulos (no rostros). Pulsa Train Model y prueba con capturas nuevas; registra errores. Si no puedes usar la herramienta, diseña el conjunto de entrenamiento y prueba en una tabla. Este clasificador de imágenes es una demostración separada del robot de distancia, no lo integres sin validar. Separa imágenes de entrenamiento de imágenes de prueba, registra predicción y etiqueta real, y calcula aciertos / pruebas. No uses confianza como sinónimo de precisión.",
        "Teachable Machine · esquema",
        "Clases|Normal / alta",
        "Entrenar|Ejemplos",
        "Probar|Imágenes distintas",
        "@ml"
      ],
      [
        "Modelo de negocio y trabajo humano",
        "Define cliente, propuesta de valor, costos potenciales, mantenimiento y entrenamiento del operario. Compara vender un dispositivo, ofrecer monitoreo como servicio o utilizarlo internamente. Automatizar una tarea no implica eliminar todo el trabajo. Evalúa qué tareas humanas se mantienen: excepciones, mantenimiento, seguridad y atención al cliente.",
        "Transformación laboral",
        "Valor|Proceso más consistente",
        "Trabajo|Supervisión y mantenimiento",
        "Riesgo|Falsas clasificaciones"
      ],
      [
        "Ética y ciberseguridad",
        "Crea matriz con riesgo, impacto y medida: acceso no autorizado → permisos mínimos; dato personal → no capturarlo; red caída → control local; error de sensor → revisión humana; código alterado → control de versiones. Usa contraseñas robustas y no compartas tokens. Consulta la Ley 1581 de protección de datos y lineamientos de Gobierno Digital en fuentes oficiales. No uses el ejemplo como sistema industrial de seguridad.",
        "Controles",
        "Confidencialidad|Acceso mínimo",
        "Integridad|Validar y versionar",
        "Disponibilidad|Modo local",
        "@law"
      ]
    ],
    "Comparación de reglas e IA, propuesta de valor y matriz de riesgos."
  ],
  [
    "Tendencias y desafíos",
    "Tu prototipo empresarial",
    "https://www.tinkercad.com/",
    "Tinkercad",
    [
      [
        "Construye tu solución",
        "Vuelve a tu ficha inicial. Define una entrada, una regla y una salida suficientes para resolver un problema pequeño. Modela la ubicación física en Tinkercad 3D y crea el circuito virtual separado. Si utilizas otro sensor, parte de un ejemplo oficial compatible y comprueba su lectura antes de añadir actuador. No necesitas replicar las cajas ni usar todos los componentes o tecnologías.",
        "Tu empresa",
        "Necesidad|Una variable",
        "Control|Una regla",
        "Actuador|Una salida",
        "@catalog",
        "@tink"
      ],
      [
        "Valida como usuario",
        "Prueba caso normal, límite, excepción y pérdida de red si aplica. Registra valor ingresado, resultado esperado, resultado real y mejora. En el simulador de ClasificaBot puedes ensayar la lógica base; tu circuito propio debe probarse en el entorno que elegiste. Presenta la maqueta como maqueta y distingue pruebas de conexión reales de simuladas.",
        "Pruebas",
        "Normal|Actúa correctamente",
        "Límite|Regla clara",
        "Excepción|Revisión humana",
        "@tests"
      ],
      [
        "Entrega y explica",
        "Reúne la problemática, maqueta, circuito, código o bloques adaptados, evidencias, datos, comunicación y matriz de riesgos. Explica en dos minutos cómo se usa, qué parte funciona y qué falta para llevarlo a producción. Añade un diagrama IoT si la red aporta valor, con demostración remota si fue posible. Evalúa pertinencia, funcionamiento, facilidad de uso, accesibilidad y responsabilidad.",
        "Producto final",
        "Maqueta|Diseño",
        "Circuito|Prueba",
        "Información|Evidencia",
        "Decisión|Adaptación propia"
      ]
    ],
    "Prototipo virtual de la empresa del equipo, evidencia verificable, ficha técnica, validación y demostración."
  ]
];
