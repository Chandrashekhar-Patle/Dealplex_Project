
import "./Items.css"

function Items(props) {


    return (
        <>
            
                <div className="Items"
                    style={{
                        backgroundImage: `url(${props.image})`,
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "center",
                        backgroundSize: "cover",
                        objectFit : "cover"
                    }}
                    
                >

                    <div className="product-Details">
                        <p>{props.name}</p>
                        <div className="items-prices">

                            <div className="new-price">
                                ${props.newPrice}
                            </div>

                            <div className="old-price">
                                ${props.oldPrice}
                            </div>
                        </div>
                    </div>
                </div>
            

        </>
    )
}

export default Items;