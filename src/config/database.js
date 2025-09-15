const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("formulario_db", "admin", "admin123", {
    host: "127.0.0.1",
    dialect: "mysql",
    port: 3308,
    logging: false,
});

module.exports = sequelize;
