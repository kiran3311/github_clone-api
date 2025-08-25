const ProductModel = require("../models/productModel")

exports.createproduct = async (req, res) => {
    try {
        let { productname, createdby } = req.body
        console.log('Incoming create user payload:', req.body);
        // username = username.toLowerCase()
        if (!productname || !createdby) {
            return res.status(400).json({
                success: false,
                message: "Please provide productname"
            })

        }

        // productname = productname.toLowerCase()
        const product = await ProductModel.findOne({
            where: {
                PRODUCTNAME: productname,
            },
        });
        if (product) {0
            return res.status(201).json({
                success: false,
                message: 'productname already exists'
            });
        }



        const newProduct = await ProductModel.create({
            PRODUCTNAME: productname,
            CREATEDBY: createdby,

        })

        return res.status(200).json({
            success: true,
            message: "Product created Successfully.",
            data: {
                id: newProduct.ID,
                productname: newProduct.PRODUCTNAME,
                createdby: newProduct.CREATEDBY
            }
        })
    } catch (error) {
        console.log("Error in create product api", error)
        return res.status(400).json({
            success: false,
            message: "Some error occured in createproduct api",
            error: error.message,
            data: {
                id: "",
                product: ""
            }
        })
    }
}




exports.getallproducts = async (req,res) => {
    try {
        const products = await ProductModel.findAll({
            attributes: ['ID', 'PRODUCTNAME', 'CREATEDBY', 'TOTALPROJECTS']
        })

        return res.status(200).json({
            status: true,
            message: "Record Fetch Successfully",
            data: products
        })
    } catch (error) {
        console.error(error)
        return res.status(500).json({
            status: false,
            message: "Error in getAllProducts Api",
            error: error

        })
    }
}
