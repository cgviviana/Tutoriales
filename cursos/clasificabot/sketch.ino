// ClasificaBot - Empaques Nova. Solo para simulación didáctica Wokwi.
// En una implementación física, el ECHO de 5 V requiere adaptación a 3,3 V,
// y el servo necesita alimentación adecuada con tierra común. No cablear maquinaria real.
#include <ESP32Servo.h>
#include <WiFi.h>
#include <PubSubClient.h>

// Clase 7: false = control local. Clase 8: true = IoT, con tema propio aleatorio.
const bool IOT = false;
const char* EQUIPO = "equipo-cambia-8f2a"; // cambiar por un código ficticio único
const int TRIG = 23, ECHO = 22, SERVO = 18, VERDE = 19, ROJO = 21;
const float LIMITE = 12.0, PRESENCIA = 30.0;
Servo compuerta;
WiFiClient red;
PubSubClient mqtt(red);
String topic;
unsigned long aceptadas=0, desviadas=0, secuencia=0;
unsigned long ultimoIntento=0, ultimaLectura=0;
bool listo=false;
int prevClase=-2, estables=0;

float medir() {
  digitalWrite(TRIG, LOW); delayMicroseconds(2);
  digitalWrite(TRIG, HIGH); delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  unsigned long pulso = pulseIn(ECHO, HIGH, 30000);
  if (!pulso) return -1;
  return pulso / 58.0; // centimetros, aproximación HC-SR04
}
void conectar() {
  if (!IOT || WiFi.status()!=WL_CONNECTED || mqtt.connected()) return;
  if (millis()-ultimoIntento<5000) return;
  ultimoIntento=millis();
  String id=String("cb-")+EQUIPO+"-"+String((uint32_t)ESP.getEfuseMac(),HEX);
  if (mqtt.connect(id.c_str())) {
    Serial.print("MQTT conectado. Tema: "); Serial.println(topic);
  } else Serial.println("MQTT no disponible; el robot sigue localmente.");
}
void registrar(float d, bool desviada) {
  secuencia++;
  if (desviada) desviadas++; else aceptadas++;
  // Solo datos ficticios. No publicar información personal en un broker público.
  String evento="{\"id\":"+String(secuencia)+",\"distancia_cm\":"+String(d,1)+
    ",\"resultado\":\""+(desviada?"Desviada":"Aceptada")+"\",\"aceptadas\":"+String(aceptadas)+
    ",\"desviadas\":"+String(desviadas)+"}";
  Serial.println(evento);
  if(IOT && mqtt.connected()) {
    if(!mqtt.publish(topic.c_str(), evento.c_str(), false)) Serial.println("No se entregó MQTT");
  } else if(IOT) Serial.println("Evento local: no enviado; copiar JSON del monitor.");
}
void setup() {
  Serial.begin(115200);
  pinMode(TRIG,OUTPUT); pinMode(ECHO,INPUT);
  pinMode(VERDE,OUTPUT); pinMode(ROJO,OUTPUT);
  compuerta.setPeriodHertz(50);
  compuerta.attach(SERVO,500,2400); compuerta.write(0);
  topic=String("laprofevivy/clasificabot/")+EQUIPO+"/eventos";
  Serial.println("ClasificaBot listo. Empezar a 40 cm.");
  if(IOT) {
    WiFi.mode(WIFI_STA);
    WiFi.begin("Wokwi-GUEST","",6);
    mqtt.setServer("broker.hivemq.com",1883);
    mqtt.setSocketTimeout(2);
    Serial.print("Tema MQTT: "); Serial.println(topic);
  }
}
void loop() {
  if(millis()-ultimaLectura>=150) {
    ultimaLectura=millis();
    float d=medir();
    // -1 lectura inválida, 0 zona libre, 1 aceptada, 2 desviada
    int clase=d<2?-1:(d> PRESENCIA?0:(d<=LIMITE?2:1));
    if(clase==prevClase) { if(estables<3) estables++; } else {prevClase=clase;estables=1;}
    if(estables>=3) {
      if(clase==-1) {
        compuerta.write(90); digitalWrite(VERDE,LOW); digitalWrite(ROJO,HIGH);
        listo=false; // no contar lectura inválida
      } else if(clase==0) {
        compuerta.write(0); digitalWrite(VERDE,LOW); digitalWrite(ROJO,LOW);
        listo=true; // una caja nueva solo después de despejar el sensor
      } else if(listo) {
        listo=false;
        bool desviada=clase==2;
        compuerta.write(desviada?90:0);
        digitalWrite(VERDE,desviada?LOW:HIGH); digitalWrite(ROJO,desviada?HIGH:LOW);
        registrar(d,desviada);
      }
    }
  }
  // Reintentos espaciados; conexión de demostración, no control industrial en tiempo real.
  if(IOT) { conectar(); if(mqtt.connected()) mqtt.loop(); }
}
