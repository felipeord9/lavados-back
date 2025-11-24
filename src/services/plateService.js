const boom = require('@hapi/boom')
const { models } = require("../libs/sequelize");

const find = async () => {
  const plates = await models.Plate.findAll();
  return plates;
};

const findOne = async (id) => {
  const plate = await models.Plate.findByPk(id);

  if (!plate) throw boom.notFound("Plate not found");

  return plate;
};

const findBy = async (plate) => {
  const placa = await models.Plate.findOne({
    where: {
      plate: plate
    }
  });

  if (!placa) throw boom.notFound("Plate not found");

  return placa;
};

const create = async (body) => {
  const plate = await models.Plate.create(body);

  return plate;
};

const update = async (id, changes) => {
  const plate = await findOne(id)
  const updatedPlate = await plate.update(changes)

  return updatedPlate
}

const remove = async(id)=>{
    const plate = findOne(id)
    ;(await plate).destroy(id)
}

module.exports = {
  find,
  findOne,
  findBy,
  create,
  update,
  remove,
};
