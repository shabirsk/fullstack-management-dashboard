const express = require('express');
const router = express.Router();
const recordController = require('../controllers/recordController');
const { validateCreateRecord, validateUpdateRecord } = require('../middleware/validation');

router.get('/', recordController.getAll);
router.get('/:id', recordController.getById);
router.post('/', validateCreateRecord, recordController.create);
router.put('/:id', validateUpdateRecord, recordController.update);
router.delete('/:id', recordController.remove);

module.exports = router;
