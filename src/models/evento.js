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
    descripcion: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    fecha: {
        type: DataTypes.DATEONLY,
        allowNull: false,
    },
    hora: {
        type: DataTypes.STRING(50),
        allowNull: false,
    },
    correo: {
        type: DataTypes.STRING(255),
        allowNull: false,
        validate: {
            isEmail: true,
        },
    },
    telefono: {
        type: DataTypes.STRING(50),
        allowNull: true,
    },
    direccion: {
        type: DataTypes.STRING(255),
        allowNull: false,
    }
}, {
    tableName: "eventos",
    timestamps: false,
});

module.exports = Evento;
