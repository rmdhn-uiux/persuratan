const router = require('express').Router()
const pengajuanController = require('../controllers/pengajuanController')
const { authenticate, authorize } = require('../middlewares/auth')
const upload = require('../middlewares/upload')

router.use(authenticate)

router.get('/', pengajuanController.getAll)
router.get('/:id', pengajuanController.getById)

router.post('/',
  authorize('mahasiswa'),
  upload.array('files'),
  pengajuanController.create
)

router.put('/:id/verify',
  authorize('admin'),
  pengajuanController.verify
)

router.put('/:id/approve',
  authorize('kaprodi'),
  pengajuanController.approve
)

router.put('/:id/reject',
  authorize('admin', 'kaprodi'),
  pengajuanController.reject
)

router.get('/:id/download',
  pengajuanController.downloadPdf
)

module.exports = router
