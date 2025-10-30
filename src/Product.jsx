import './Product.css'

function Product(props) {
    return (
        <>
            <div className="box">
                <div className="in">
                </div>
                <div className="name">
                    <p><b>{props.Product}</b></p>
                </div>
                <div className="weight">
                    <p>{props.weight}</p>
                </div>
                <div className="about">
                    <p>Price:{props.name}</p>
                </div>
            </div>
        </>
    )
}

export default Product;
