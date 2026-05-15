const sequelize = require('./config/database');
const Provincia = require('./models/provincia');

const provinciasData = [
  { nombre: 'Álava', comunidad_autonoma: 'País Vasco', capital: 'Vitoria', poblacion: 334412, superficie: 3037.3 },
  { nombre: 'Albacete', comunidad_autonoma: 'Castilla-La Mancha', capital: 'Albacete', poblacion: 386464, superficie: 14923.7 },
  { nombre: 'Alicante', comunidad_autonoma: 'Comunidad Valenciana', capital: 'Alicante', poblacion: 1950357, superficie: 5816.5 },
  { nombre: 'Almería', comunidad_autonoma: 'Andalucía', capital: 'Almería', poblacion: 753301, superficie: 8775.5 },
  { nombre: 'Asturias', comunidad_autonoma: 'Principado de Asturias', capital: 'Oviedo', poblacion: 1005397, superficie: 10603.6 },
  { nombre: 'Ávila', comunidad_autonoma: 'Castilla y León', capital: 'Ávila', poblacion: 159764, superficie: 8050.2 },
  { nombre: 'Badajoz', comunidad_autonoma: 'Extremadura', capital: 'Badajoz', poblacion: 666146, superficie: 21766.3 },
  { nombre: 'Baleares', comunidad_autonoma: 'Islas Baleares', capital: 'Palma', poblacion: 1209906, superficie: 4991.7 },
  { nombre: 'Barcelona', comunidad_autonoma: 'Cataluña', capital: 'Barcelona', poblacion: 5821032, superficie: 7728.2 },
  { nombre: 'Burgos', comunidad_autonoma: 'Castilla y León', capital: 'Burgos', poblacion: 358171, superficie: 14291.8 },
  { nombre: 'Cáceres', comunidad_autonoma: 'Extremadura', capital: 'Cáceres', poblacion: 384151, superficie: 19867.8 },
  { nombre: 'Cádiz', comunidad_autonoma: 'Andalucía', capital: 'Cádiz', poblacion: 1259124, superficie: 7440.3 },
  { nombre: 'Cantabria', comunidad_autonoma: 'Cantabria', capital: 'Santander', poblacion: 588387, superficie: 5321.1 },
  { nombre: 'Castellón', comunidad_autonoma: 'Comunidad Valenciana', capital: 'Castellón de la Plana', poblacion: 601956, superficie: 6631.8 },
  { nombre: 'Ciudad Real', comunidad_autonoma: 'Castilla-La Mancha', capital: 'Ciudad Real', poblacion: 489373, superficie: 19813.2 },
  { nombre: 'Córdoba', comunidad_autonoma: 'Andalucía', capital: 'Córdoba', poblacion: 772439, superficie: 13771.3 },
  { nombre: 'La Coruña', comunidad_autonoma: 'Galicia', capital: 'La Coruña', poblacion: 1126198, superficie: 7950.4 },
  { nombre: 'Cuenca', comunidad_autonoma: 'Castilla-La Mancha', capital: 'Cuenca', poblacion: 198031, superficie: 17140.4 },
  { nombre: 'Gerona', comunidad_autonoma: 'Cataluña', capital: 'Gerona', poblacion: 808674, superficie: 5909.8 },
  { nombre: 'Granada', comunidad_autonoma: 'Andalucía', capital: 'Granada', poblacion: 934072, superficie: 12646.9 },
  { nombre: 'Guadalajara', comunidad_autonoma: 'Castilla-La Mancha', capital: 'Guadalajara', poblacion: 272462, superficie: 12214.0 },
  { nombre: 'Guipúzcoa', comunidad_autonoma: 'País Vasco', capital: 'San Sebastián', poblacion: 726834, superficie: 1980.6 },
  { nombre: 'Huelva', comunidad_autonoma: 'Andalucía', capital: 'Huelva', poblacion: 533968, superficie: 10128.0 },
  { nombre: 'Huesca', comunidad_autonoma: 'Aragón', capital: 'Huesca', poblacion: 226878, superficie: 15636.3 },
  { nombre: 'Jaén', comunidad_autonoma: 'Andalucía', capital: 'Jaén', poblacion: 620637, superficie: 13496.1 },
  { nombre: 'León', comunidad_autonoma: 'Castilla y León', capital: 'León', poblacion: 447476, superficie: 15580.8 },
  { nombre: 'Lérida', comunidad_autonoma: 'Cataluña', capital: 'Lérida', poblacion: 447343, superficie: 12171.8 },
  { nombre: 'Lugo', comunidad_autonoma: 'Galicia', capital: 'Lugo', poblacion: 323989, superficie: 9856.1 },
  { nombre: 'Madrid', comunidad_autonoma: 'Comunidad de Madrid', capital: 'Madrid', poblacion: 7000621, superficie: 8027.7 },
  { nombre: 'Málaga', comunidad_autonoma: 'Andalucía', capital: 'Málaga', poblacion: 1751600, superficie: 7306.1 },
  { nombre: 'Murcia', comunidad_autonoma: 'Región de Murcia', capital: 'Murcia', poblacion: 1552457, superficie: 11313.1 },
  { nombre: 'Navarra', comunidad_autonoma: 'Comunidad Foral de Navarra', capital: 'Pamplona', poblacion: 672146, superficie: 10391.4 },
  { nombre: 'Orense', comunidad_autonoma: 'Galicia', capital: 'Orense', poblacion: 304245, superficie: 7273.3 },
  { nombre: 'Palencia', comunidad_autonoma: 'Castilla y León', capital: 'Palencia', poblacion: 157205, superficie: 8052.5 },
  { nombre: 'Las Palmas', comunidad_autonoma: 'Canarias', capital: 'Las Palmas de Gran Canaria', poblacion: 1140237, superficie: 4065.5 },
  { nombre: 'Pontevedra', comunidad_autonoma: 'Galicia', capital: 'Pontevedra', poblacion: 948712, superficie: 4494.5 },
  { nombre: 'La Rioja', comunidad_autonoma: 'La Rioja', capital: 'Logroño', poblacion: 322481, superficie: 5045.2 },
  { nombre: 'Salamanca', comunidad_autonoma: 'Castilla y León', capital: 'Salamanca', poblacion: 327023, superficie: 12349.9 },
  { nombre: 'Santa Cruz de Tenerife', comunidad_autonoma: 'Canarias', capital: 'Santa Cruz de Tenerife', poblacion: 1066405, superficie: 3381.2 },
  { nombre: 'Segovia', comunidad_autonoma: 'Castilla y León', capital: 'Segovia', poblacion: 155332, superficie: 6920.7 },
  { nombre: 'Sevilla', comunidad_autonoma: 'Andalucía', capital: 'Sevilla', poblacion: 1960257, superficie: 14036.1 },
  { nombre: 'Soria', comunidad_autonoma: 'Castilla y León', capital: 'Soria', poblacion: 89528, superficie: 10306.4 },
  { nombre: 'Tarragona', comunidad_autonoma: 'Cataluña', capital: 'Tarragona', poblacion: 848592, superficie: 6302.6 },
  { nombre: 'Teruel', comunidad_autonoma: 'Aragón', capital: 'Teruel', poblacion: 134545, superficie: 14809.3 },
  { nombre: 'Toledo', comunidad_autonoma: 'Castilla-La Mancha', capital: 'Toledo', poblacion: 725459, superficie: 15369.7 },
  { nombre: 'Valencia', comunidad_autonoma: 'Comunidad Valenciana', capital: 'Valencia', poblacion: 2656291, superficie: 10807.3 },
  { nombre: 'Valladolid', comunidad_autonoma: 'Castilla y León', capital: 'Valladolid', poblacion: 521323, superficie: 8110.5 },
  { nombre: 'Vizcaya', comunidad_autonoma: 'País Vasco', capital: 'Bilbao', poblacion: 1162451, superficie: 2217.2 },
  { nombre: 'Zamora', comunidad_autonoma: 'Castilla y León', capital: 'Zamora', poblacion: 166471, superficie: 10561.3 },
  { nombre: 'Zaragoza', comunidad_autonoma: 'Aragón', capital: 'Zaragoza', poblacion: 979423, superficie: 17274.3 },
  { nombre: 'Ceuta', comunidad_autonoma: 'Ciudad Autónoma de Ceuta', capital: 'Ceuta', poblacion: 83039, superficie: 18.5 },
  { nombre: 'Melilla', comunidad_autonoma: 'Ciudad Autónoma de Melilla', capital: 'Melilla', poblacion: 85491, superficie: 13.4 }
];


async function seed() {
    try {
        await sequelize.sync({ force: true });
        await Provincia.bulkCreate(provinciasData);
        console.log('Datos de provincias insertados correctamente');
        process.exit(0);
    } catch (error) {
        console.error('Error al insertar los datos de provincias:', error);
        process.exit(1);
    }
}

seed();