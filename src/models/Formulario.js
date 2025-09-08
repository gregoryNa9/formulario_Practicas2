const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Formulario = sequelize.define("Formulario", {
    id_formulario: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    nombre: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    empresa: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    correo: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            isEmail: true,
        },
    },
    telefono: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    cargo: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    direccion: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    sector: {
        type: DataTypes.ENUM(
            "Productores / Agroindustria",
            "Industriales / Manufactureros",
            "Comerciantes / Distribuidores",
            "Importadores",
            "Exportadores",
            "Salud",
            "Servicios Empresariales",
            "Logística y Transporte",
            "Finanzas y Seguros",
            "Tecnología e Innovación",
            "Turístico",
            "Servicios",
            "Otro"
        ),
        allowNull: false,
    },
}, {
    tableName: "formularios",
    timestamps: false,
});

module.exports = Formulario;
