const router = require('express').Router()
const templateSuratController = require('../controllers/templateSuratController')
const { authenticate, authorize } = require('../middlewares/auth')

router.get('/',
  authenticate,
  authorize('admin'),
  templateSuratController.getAll
)

router.get('/:jenis_surat_id',
  authenticate,
  templateSuratController.getByJenisSurat
)

router.post('/',
  authenticate,
  authorize('admin'),
  templateSuratController.upsert
)

router.delete('/:jenis_surat_id',
  authenticate,
  authorize('admin'),
  templateSuratController.delete
)

module.exports = router
