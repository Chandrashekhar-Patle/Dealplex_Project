import TataProduct from "../assets/Tata_product.png";
import Product2 from "../assets/product_2.png";
import Product3 from "../assets/product_3.png";
import Product4 from "../assets/product-4.png";
import Items from "../components/Items/Items";
import "./Product.css"

const ProductItems = [
    {
        image: TataProduct,
        name: "Tata namak",
        newPrice: 12,
        oldPrice: 15,
    },
    {
        image: Product2,
        name: "Tata namak",
        newPrice: 12,
        oldPrice: 15,
    },
    {
        image: Product3,
        name: "Tata namak",
        newPrice: 12,
        oldPrice: 15,
    },
    {
        image: Product4,
        name: "Tata namak",
        newPrice: 12,
        oldPrice: 15,
    },
]


function Product() {
    return (
        <>
            <div className="Product">
                <h1>Shop Fresh Groceries</h1>
                <div className="prodctItems">
                    {
                        ProductItems.map((item, index) => (
                            <Items
                                key={index} image={item.image} name={item.name} newPrice={item.newPrice} oldPrice={item.oldPrice} />
                        ))
                    }
                </div>
            </div>
        </>
    )
}
export default Product;