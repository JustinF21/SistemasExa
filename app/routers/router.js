
let express = require('express');
let router = express.Router();

 //constasntes de rutas 
const customers = require('../controllers/controller.js');
const repartidores = require('../controllers/repartidorController.js');

router.post('/api/customers/create', customers.create);
router.get('/api/customers/all', customers.retrieveAllCustomers);
router.get('/api/customers/onebyid/:id', customers.getCustomerById);
router.get('/api/customers/filteringbyage', customers.filteringByAge);
router.get('/api/customers/pagination', customers.pagination);
router.get('/api/customers/pagefiltersort', customers.pagingfilteringsorting);
router.put('/api/customers/update/:id', customers.updateById);
router.delete('/api/customers/delete/:id', customers.deleteById);

router.post('/api/repartidores/create', repartidores.create);
router.get('/api/repartidores/all', repartidores.retrieveAllRepartidores);
router.get('/api/repartidores/onebyid/:id', repartidores.getRepartidorById);
router.get('/api/repartidores/filteringbyage', repartidores.filteringByAge);
router.get('/api/repartidores/pagination', repartidores.pagination);
router.get('/api/repartidores/pagefiltersort', repartidores.pagingfilteringsorting);
router.put('/api/repartidores/update/:id', repartidores.updateById);
router.delete('/api/repartidores/delete/:id', repartidores.deleteById);

module.exports = router;

