const WashService = require("../services/washService");

const findAllWashes = async (req, res, next) => {
  try {
    const data = await WashService.find();

    res.status(200).json({
      message: "OK",
      data,
    });
  } catch (error) {
    next(error);
  }
};

const findOneWash = async (req, res, next) => {
  try {
    const { params: { id } } = req
    const data = await WashService.findOne(id)

    res.status(200).json({
      message: 'OK',
      data
    })
  } catch (error) {
    next(error)
  }
}

const createWash = async (req, res, next) => {
  try {
    const { body } = req
    const data = await WashService.create(body)

    res.status(201).json({
      message: 'Created',
      data
    })
  } catch (error) {
    next(error)
  }
}

const updateWash =async (req, res, next) => {
  try {
    const { body, params: { id } } = req
    const data = await WashService.update(id, body)

    res.status(200).json({
      message: 'Updated',
      data
    })
  } catch (error) {
    next(error)
  }
}

module.exports = {
  findAllWashes,
  findOneWash,
  createWash,
  updateWash,
}