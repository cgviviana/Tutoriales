//Creado con Ardora - www.webardora.net
//bajo licencia Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0)
//para otros usos contacte con el autor
var timeAct=160; timeIni=160; timeBon=1;
var successes=0; successesMax=1; attempts=0; attemptsMax=1;
var score=0; scoreMax=1; scoreInc=1; scoreDec=1
var typeGame=0;
var tiTime=true;
var tiTimeType=1;
var tiButtonTime=true;
var textButtonTime="Comenzar";
var tiSuccesses=true;
var tiAttempts=true;
var tiScore=true;
var startTime;
var colorBack="#FFFDFD"; colorButton="#91962F"; colorText="#000000"; colorSele="#FF8000";
var goURLNext=false; goURLRepeat=false;tiAval=false;
var scoOk=0; scoWrong=0; scoOkDo=0; scoWrongDo=0; scoMessage=""; scoPtos=10;
var fMenssage="Verdana, Geneva, sans-serif";
var fActi="Verdana, Geneva, sans-serif";
var fEnun="Verdana, Geneva, sans-serif";
var timeOnMessage=5; messageOk="¡Felicitaciones!"; messageTime="Tiempo fuera"; messageError="¡Inténtalo de nuevo!"; messageErrorG="¡Inténtalo de nuevo!"; messageAttempts="Intetos agotados"; isShowMessage=false;
var urlOk=""; urlTime=""; urlError=""; urlAttempts="";
var goURLOk="_blank"; goURLTime="_blank"; goURLAttempts="_blank"; goURLError="_blank"; 
borderOk="#008000"; borderTime="#FF0000";borderError="#FF0000"; borderAttempts="#FF0000";
var wordsGame="UHJvZ1N1bQ=="; wordsStr = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
function giveZindex(typeElement){var valueZindex=0; capas=document.getElementsByTagName(typeElement);
for (i=0;i<capas.length;i++){if (parseInt($(capas[i]).css("z-index"),10)>valueZindex){valueZindex=parseInt($(capas[i]).css("z-index"),10);}}return valueZindex;}
var actMaxWidth="600"; actMaxHeight="500";profG=0;dirMedia="ProgSum_resources/media/";
var indexG=0;
var words1G=["SW5pY2lhciBwcm9ncmFtYQ==","Tm9tYnJhciBlbCBwcm9ncmFtYQ==","RGVjbGFyYXIgdmFyaWFibGVzIG51bcOpcmljYXMgZW4gY2Vybw==","UGVkaXIgYWwgdXN1YXJpbyBsb3MgbsO6bWVyb3M=","TGVlciB5IGFsbWFjZW5hciBlbiBsYXMgdmFyaWFibGVzIGRlY2xhcmFkYXMsIGxvIGVzY3JpdG8gcG9yIGVsIHVzdWFyaW8=","QXNpZ25hciBsYSB2YXJpYWJsZSBjb24gbGEgIG9wZXJhY2nDs24gZGVzZWFkYQ==","TW9zdHJhciBlbCByZXN1bHRhZG8=","RmluYWxpemFyIHByb2dyYW1h"];
var words2G=[];
var words3G=[];
var c1=[16,19,36,28,71,45,20,18];
var c2=[];
var c3=[];
