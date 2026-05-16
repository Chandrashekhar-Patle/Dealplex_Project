import Dealplex_logo from '../../assets/Dealplex_logo.png';
import TrackOrder from "../../assets/trackorder.svg";
import CartIcon from "../../assets/cart.svg";
import { IoIosSearch } from "react-icons/io";
import './Header.css';

function Header() {
    
    return(
        <>
            <header>
                <div className="logo">
                    <img src={Dealplex_logo} alt="logo" />
                </div>

                <form action="">
                    <input type="search" name="" id="" placeholder='Search Product & Restaurants' />
                    <button className='search'><IoIosSearch /></button>
                </form>

                <nav className="navItems">
                    <img src={TrackOrder} alt="TrackOrder" />
                    <img src={CartIcon} alt="CartIcon" />
                    <button>Sign in</button>
                </nav>
            </header>
        </>
    )
}
export default Header;