const express = require("express");
const cors = require("cors");
const sequelize = require("./config/database");

// Importar modelos
const Evento = require("./models/Evento");
const Confirmacion = require("./models/Confirmacion");

// Definir relación (una confirmación pertenece a un evento)
Confirmacion.belongsTo(Evento, {
    foreignKey: "eventoId",   // clave foránea en la tabla confirmaciones
    as: "evento"
});
Evento.hasMany(Confirmacion, {
    foreignKey: "eventoId",
    as: "confirmaciones"
});

// Importar rutas
const confirmacionRoutes = require("./routes/confirmacion.routes");
const eventoRoutes = require("./routes/evento.routes");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas principales
app.use("/api/confirmaciones", confirmacionRoutes);
app.use("/api/eventos", eventoRoutes);

// Verificar conexión a la base de datos
sequelize.authenticate()
    .then(() => {
        console.log("✅ Conectado a la base de datos");
        // Solo en desarrollo: crea o actualiza tablas según modelos
        // sequelize.sync({ alter: true });
    })
    .catch(err => console.error("❌ Error de conexión:", err));

// Iniciar servidor
const PORT = 8080;
app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
