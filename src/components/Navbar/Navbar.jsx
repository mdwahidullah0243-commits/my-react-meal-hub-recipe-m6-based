import './Navbar.css';
import NavBottomPart from './NavBottomPart';
import NavTopPart from './NavTopPart';

const Navbar = () => {
    return (
        <div className='space-y-5'>
            <NavTopPart />
            <NavBottomPart />
        </div>
    );
};

export default Navbar;