const Product = require("../models/Product");//importing Product schema



const getProducts = async (req, res) => {
    try {
        const filter = {};//stores the conditions for filtering
        const limit = Math.max(1, Math.min(Number(req.query.limit) || 20, 100));//how many products should be send in one page (1,100)
        const { cursor } = req.query;//getting cursor info

        //if cursor exists
        if (cursor) {
            try {
                //decoding cursor info
                const decodedCursor = JSON.parse(
                    Buffer.from(cursor, "base64").toString()
                )

                //setting filtering conditions
                filter.$or = [
                    {
                        updatedAt: {
                            $lt: new Date(decodedCursor.updatedAt)//updatedAt should be less than decodedCursor's updatedAt
                        }
                    },
                    {
                        updatedAt: new Date(decodedCursor.updatedAt),//if they are equal use _id as tie breaker
                        _id: {
                            $lt: decodedCursor._id
                        }
                    }
                ];
            }
            catch (err) {
                return res.status(400).json({
                    message: "Invalid cursor"
                });
            }
        }

        //getting category if present
        if (req.query.category) {
            filter.category = req.query.category;
        }


        //getting the products from db using aggregate
        const products = await Product.aggregate([
            {
                $match : filter
            },
            {
                $sort : {
                    updatedAt : -1,
                    _id : -1
                }
            },
            {
                $limit : limit + 1
            }
        ]);

        //checking if next page exists
        const hasNextPage = products.length > limit;

        //if there is a next page remove the last product from products 
        if (hasNextPage) {
            products.pop();
        }

        //getting the last proudct from products
        const lastProduct = products[products.length - 1];

        let nextCursor = null;//initialising next cursor

        //checking for nextpage and last product
        if (hasNextPage && lastProduct) {
            nextCursor = Buffer.from(
                JSON.stringify({
                    updatedAt : lastProduct.updatedAt,
                    _id : lastProduct._id
                })
            ).toString("base64");
        }

        res.status(200).json({ products, hasNextPage, nextCursor });
    }
    catch (err) {
        console.log(err);
        res.status(500).json({
            message: err.message
        });
    }
};

module.exports = { getProducts };