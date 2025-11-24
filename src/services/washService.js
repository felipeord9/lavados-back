const boom = require('@hapi/boom')
const { models } = require("../libs/sequelize");

const find = async () => {
  const washes = await models.Wash.findAll({
    order: [["id", "DESC"]],
  });
  return washes;
};

const findOne = async (id) => {
  const wash = await models.Wash.findByPk(id);

  if (!wash) throw boom.notFound("Wash not found");

  return wash;
};

const create = async (body) => {
  const wash = await models.Wash.create(body);

  return wash;
};

const update = async (id, changes) => {
  const wash = await findOne(id)
  const updatedWash = await wash.update(changes)

  return updatedWash
}

module.exports = {
  find,
  findOne,
  create,
  update
};
