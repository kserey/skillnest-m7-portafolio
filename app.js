require('dotenv').config();
const express = require('express');
const app = express();
const routes = require('./routes');
const db = require('./models');

const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/', routes);

db.sequelize.sync({ force: false }).then(() => {
    console.log('BD conectada y sincronizada');
    app.listen(PORT, () => {
        console.log(`Servidor corriendo en puerto ${PORT}`);
    });
}).catch(err => {
    console.error('Error de conexión:', err);
});