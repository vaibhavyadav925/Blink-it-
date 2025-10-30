import './Navbar.css'

function Navbar() {
    return (
        <>
            <div className="navbar">
                <div className="logo">
                    <img src="./public/images/blinkit-logo-hd.png" alt="logo" height={140} />
                </div>
                <div className="address">
                    <h3><b>Delivery in 8 Minutes</b></h3>
                    <p><b>Home -</b>168/9,Vijay Nagar....</p>
                </div>

            </div>

        </>
    );
}
export default Navbar;