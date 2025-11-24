const { Model, DataTypes, Sequelize } = require("sequelize");

const WASH_TABLE = "washes";

const WashSchema = {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  rowId: {
    type: DataTypes.BIGINT,
    allowNull: false,
    field: 'row_id'
  },
  driverName: {
    type: DataTypes.STRING,
    allowNull: false,
    field: 'driver_name'
  },
  plate: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  bill: {
    type: DataTypes.BOOLEAN,
    allowNull: true,
  },
  evidence: {
    type: DataTypes.BOOLEAN,
    allowNull: true,
  },
  createdAt: {
    type: DataTypes.DATE,
    allowNull: false,
    field: "created_at",
  },
  createdBy: {
    type: DataTypes.STRING,
    allowNull: false,
    field: "created_by",
  },
  observations: {
    type: DataTypes.TEXT,
    allowNull: true
  },
};

class Wash extends Model {
  static associate(models) {
  }

  static config(sequelize) {
    return {
      sequelize,
      tableName: WASH_TABLE,
      modelName: 'Wash',
      timestamps: false
    }
  }
}

module.exports = {
  WASH_TABLE,
  WashSchema,
  Wash
}