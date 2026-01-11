import { useNavigate } from "react-router-dom";

const NavbarLeft = () => {
    const navigate = useNavigate();
    return (
        <div onClick={() => navigate(`/`)} className="cursor-pointer text-6xl font-bold">Shop<span className="text-pink-600 hover:text-black">Zone</span></div>
    );
};  

export default NavbarLeft;