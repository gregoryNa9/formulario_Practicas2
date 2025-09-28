const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Evento = sequelize.define("Evento", {
    id_evento: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    titulo: {
        type: DataTypes.STRING(255),
        allowNull: false,
    },
    fecha: {
        type: DataTypes.DATEONLY,
        allowNull: false,
    },
    direccion: {
        type: DataTypes.STRING(255),
        allowNull: false,
    }
}, {
    tableName: "eventos",     // 👈 usa exactamente la tabla existente
    freezeTableName: true,    // 👈 no cambia el nombre de la tabla
    timestamps: false,        // 👈 no agrega createdAt/updatedAt
});

module.exports = Evento;
