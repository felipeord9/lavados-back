const { Model, DataTypes, Sequelize } = require("sequelize");

const PLATE_TABLE = "plates";

const PlateSchema = {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  plate: {
    type: DataTypes.STRING,
    allowNull: false,
  },
};

class Plate extends Model {
  static associate(models) {
  }

  static config(sequelize) {
    return {
      sequelize,
      tableName: PLATE_TABLE,
      modelName: 'Plate',
      timestamps: false
    }
  }
}

module.exports = {
  PLATE_TABLE,
  PlateSchema,
  Plate
}