const express = require('express')
const passport = require('passport')
const PlateController = require('../../controllers/plateController')
const { checkRoles } = require('../../middlewares/authHandler')

const router = express.Router()

router.use(
  passport.authenticate('jwt', { session: false })
)

router
  .get('/', PlateController.findAllPlates)
  .get('/:id', PlateController.findOnePlate)
  .get('/plate/:plate', PlateController.findByPlate)
  .post('/', checkRoles("admin"), PlateController.createPlate)
  .patch('/:id', checkRoles("admin"), PlateController.updatePlate)
  .delete('/id/:id', checkRoles("admin"), PlateController.deletePlate)

module.exports = router