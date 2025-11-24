const { User, UserSchema } = require('./userModel')
const { Wash, WashSchema } = require('./washModel')
const { Driver, DriverSchema } = require('./driverModel')
const { Plate, PlateSchema } = require('./plateModel')

function setupModels(sequelize) {
  User.init(UserSchema, User.config(sequelize))
  Wash.init(WashSchema, Wash.config(sequelize))
  Driver.init(DriverSchema, Driver.config(sequelize))
  Plate.init(PlateSchema, Plate.config(sequelize))

  User.associate(sequelize.models)
  Wash.associate(sequelize.models)
  Driver.associate(sequelize.models)
  Plate.associate(sequelize.models)
}

module.exports = setupModels