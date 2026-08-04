let products = [];

function getAllProducts(req, res) {
    res.status(200).json({
        message: "All products fetched successfully",
        products: products
    });
} 

function getProductById(req, res) {

    const id = req.params.id;
    const product = products.find((p)=>{
        return p.id == id
    })

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    res.status(200).json({
        message: "Product fetched successfully",
        product: product
    });

} 

function addProduct(req, res) {

    const newproduct = req.body;
    products.push(newproduct);
    res.status(201).json({
        message: "Product added successfully",
        product: newproduct
    });
}

function updateProduct(req, res) {
    
    const id = req.params.id; 
    const product= products.find((p)=>{
        return p.id == id
    })

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }
    const updatedProduct = req.body; 
    
    product.name = updatedProduct.name 
    product.price = updatedProduct.price
    product.stock = updatedProduct.stock

    res.status(200).json({
        message: "Product updated successfully",
        product: product
    });
}

function deleteProduct(req, res) {
    const id = req.params.id;
    const productlength = products.length;
    products = products.filter((p)=>{
        return p.id != id
    });
    if(productlength === products.length){
        return res.status(404).json({
            message: "Product not found"
        });
    }
    res.status(200).json({
        message: "Product deleted successfully"
    });


} 

module.exports = {
    getAllProducts,
    getProductById,
    addProduct,
    updateProduct,
    deleteProduct
}