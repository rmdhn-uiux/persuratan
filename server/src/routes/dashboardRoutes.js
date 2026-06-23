const router = require('express').Router()
const dashboardController = require('../controllers/dashboardController')
const { authenticate } = require('../middlewares/auth')

router.get('/stats', authenticate, dashboardController.stats)
router.get('/activity-logs', authenticate, dashboardController.activityLogs)

module.exports = router
