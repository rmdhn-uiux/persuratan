const router = require('express').Router()
const jenisSuratController = require('../controllers/jenisSuratController')
const { authenticate, authorize } = require('../middlewares/auth')

router.get('/', jenisSuratController.getAll)
router.get('/:id', jenisSuratController.getById)

router.post('/',
  authenticate,
  authorize('admin'),
  jenisSuratController.create
)

router.put('/:id',
  authenticate,
  authorize('admin'),
  jenisSuratController.update
)

router.delete('/:id',
  authenticate,
  authorize('admin'),
  jenisSuratController.delete
)

module.exports = router
