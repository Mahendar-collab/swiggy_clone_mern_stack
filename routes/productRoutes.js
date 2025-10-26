const express = require('express');
const productContoller = require("../controllers/productController")

const router = express.Router();

router.post('/add-product/:firmId', productContoller.addProduct);
router.get('/:firmId/products', productContoller.getProductByFirm)

router.get('/uploads/:imageName', (req,res) => {
    const imageName = req.params.imageName;
    req.headersSend('Content-Type', 'image/jpeg');
    res.sendFile(Path2D.join(__dirname,'..','uploads',imageName))
})

router.delete('/:productId',productContoller.deleteProductById);

module.exports = router;