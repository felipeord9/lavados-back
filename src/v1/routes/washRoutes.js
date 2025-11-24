const express = require('express')
const passport = require('passport')
const WashController = require('../../controllers/washController')
const { checkRoles } = require('../../middlewares/authHandler')

const router = express.Router()

router.use(
  passport.authenticate('jwt', { session: false })
)

router
  .get('/', WashController.findAllWashes)
  .get('/:id', WashController.findOneWash)
  .post('/', checkRoles("admin"), WashController.createWash)
  .patch('/:id', checkRoles("admin"), WashController.updateWash)

module.exports = router