import './ProductTab.css';
import Product from './Product.jsx';
import Heading from './Head.jsx';


function ProductTab() {
    return (
        <>
            <Heading about="Dairy, Bread & Eggs" />
            <div className="products" >
                <Product name=" 2354" weight="1 ltr" Product="Amul Gold Full Cream Milk" img src=".public/images/milk.png" />
                <Product name=" 1500" weight="390 g" Product="Amul Masti Pouch Curd" />
                <Product name=" 1499" weight="100 g" Product="Amul Pure Milk Cheese Slices" />
                <Product name=" 1199" weight="500 ml" Product="Amul Taaza Toned Milk" />
                <Product name=" 1399" weight="400 ml" Product="Good Morning Malai Milk Bread" />
                <Product name=" 999" weight="1 kg" Product="Amul Masti Pouch Curd" />
            </div>
            <Heading about="Rolling paper & tobacco" />
            <div className="products">
                <Product name="2354" />
                <Product name="1500" />
                <Product name="1499" />
                <Product name="1199" />
                <Product name="1399" />
                <Product name="999" />
            </div>
        </>
    )
}

export default ProductTab;