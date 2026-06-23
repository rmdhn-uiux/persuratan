const router = require('express').Router()
const suratController = require('../controllers/suratController')
const { authenticate, authorize } = require('../middlewares/auth')

router.get('/',
  authenticate,
  authorize('admin'),
  suratController.getAll
)

router.get('/validasi/:pengajuan_id', suratController.validasi)

module.exports = router
