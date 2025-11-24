const PlateService = require("../services/plateService");

const findAllPlates = async (req, res, next) => {
  try {
    const data = await PlateService.find();

    res.status(200).json({
      message: "OK",
      data,
    });
  } catch (error) {
    next(error);
  }
};

const findOnePlate = async (req, res, next) => {
  try {
    const { params: { id } } = req
    const data = await PlateService.findOne(id)

    res.status(200).json({
      message: 'OK',
      data
    })
  } catch (error) {
    next(error)
  }
}

const findByPlate = async (req, res, next) => {
  try {
    const { params: { plate } } = req

    console.log(plate)

    const data = await PlateService.findBy(plate)

    res.status(200).json({
      message: 'OK',
      data
    })
  } catch (error) {
    next(error)
  }
}

const createPlate = async (req, res, next) => {
  try {
    const { body } = req
    const data = await PlateService.create(body)

    res.status(201).json({
      message: 'Created',
      data
    })
  } catch (error) {
    next(error)
  }
}

const updatePlate =async (req, res, next) => {
  try {
    const { body, params: { id } } = req
    const data = await PlateService.update(id, body)

    res.status(200).json({
      message: 'Updated',
      data
    })
  } catch (error) {
    next(error)
  }
}

const deletePlate = async(req,res,next)=>{
  try{
    const { params: { id } } = req

    console.log(id)

    const data = await PlateService.remove(id)
    res.status(200).json({
      message:'Deleted',
      data
    })
  } catch(error){
    next(error)
  }
}

module.exports = {
  findAllPlates,
  findOnePlate,
  findByPlate,
  createPlate,
  updatePlate,
  deletePlate,
}