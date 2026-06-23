const router = require('express').Router()
const userController = require('../controllers/userController')
const { authenticate, authorize } = require('../middlewares/auth')

router.use(authenticate)
router.use(authorize('admin'))

router.get('/', userController.getAll)
router.get('/:id', userController.getById)
router.post('/', userController.create)
router.put('/:id', userController.update)
router.delete('/:id', userController.delete)

module.exports = router
