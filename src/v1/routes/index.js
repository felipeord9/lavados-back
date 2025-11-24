const express = require('express')
const UserRoutes = require('./userRoutes')
const MailRoutes = require('./mailRoutes')
const DriverRoutes = require('./driverRoutes')
const AuthRoutes = require('./authRoutes')
const PlateRoutes = require('./plateRoutes')
const WashRoutes = require('./washRoutes')
const EvidenceRoutes = require('./evidenceRoutes')

function routerApi(app) {
    const router = express.Router()

    app.use('/api/v1/', router)

    router.use('/auth', AuthRoutes)
    router.use('/users', UserRoutes)
    router.use('/mail', MailRoutes)
    router.use('/drivers', DriverRoutes)
    router.use('/plates', PlateRoutes)
    router.use('/washes', WashRoutes)
    router.use('/upload', EvidenceRoutes)

}

module.exports = routerApi