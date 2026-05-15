require('dotenv').config();

const express = require('express');
const cors = require('cors');
const app = express();
const sequelize = require('./config/database');
const provinciasRouter = require('./routes/provincias');

app.use(cors());
app.use(express.json());
app.use('/provincias', provinciasRouter);
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('Api de provincias');
});

sequelize.sync()
    .then(() => {
        console.log('Conexión a la base de datos establecida');
        app.listen(PORT, () => {
            console.log(`Servidor corriendo en el puerto ${PORT}`);
        });
    })
    .catch((error) => {
        console.error('Error al conectar a la base de datos:', error); 
    });
