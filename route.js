// The photo story and the WebGL tour share one route and the same stop IDs.
const journey = [
  {id:'valley', name:'Посёлок с высоты', short:'Долина', photo:'above', text:'Между склонами видны первые крыши. Вдоль края луга идёт дорога, по которой мы попадём в посёлок.'},
  {id:'street', name:'По улице', short:'Улица', photo:'lane', text:'На повороте стоит деревянный дом с тёмной крышей. У ворот припаркован рыжий пикап. Свернём к беседке за домом.'},
  {id:'garden', name:'Через сад', short:'Сад', photo:'gazebo', text:'От беседки пройдём по каменным плитам к дому. За поворотом дорожки начинается терраса.'},
  {id:'terrace', name:'На террасе', short:'Терраса', photo:'terrace', text:'Под свесом крыши стоит большой стол. За стеклянными дверями уже видна гостиная.'},
  {id:'interior', name:'Кухня-гостиная', short:'Гостиная', photo:'interior', text:'Утренний свет проходит через высокие окна и ложится на обеденный стол. Дальше по коридору — спальни.'},
  {id:'bedroom', name:'В спальне', short:'Спальня', photo:'bedroom', text:'В конце дома тише всего. В зеркале у изголовья снова видны сад и склоны гор, откуда началась прогулка.'}
];
if (typeof module !== 'undefined' && module.exports) module.exports = journey;
