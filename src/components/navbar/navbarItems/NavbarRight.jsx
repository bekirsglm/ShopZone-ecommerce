import { useEffect } from "react";
import { AiOutlineHeart } from "react-icons/ai";
import { BiSearch } from "react-icons/bi";
import { SlBasket } from "react-icons/sl";
import { useDispatch, useSelector } from "react-redux";
import { getCartTotal } from "../../../redux/cartSlice";
import { useNavigate } from "react-router-dom";
import { User } from "lucide-react";

const NavbarRight = () => {
  const dispatch = useDispatch();
  const {carts} =  useSelector(state => state.cart)
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(getCartTotal());
  },[dispatch])
   
  return (
    <div className='flex items-center gap-8'>
      <div className='flex items-center border p-3 rounded-full  bg-gray-200'>
        <input className=' bg-gray-200 outline-none' type="text" placeholder='Arama Yapınız...' />
        <BiSearch className="cursor-pointer hover:text-pink-500" size={28}/>
      </div>
      <AiOutlineHeart className="cursor-pointer hover:text-pink-500" size={28}/>
      <div onClick={()=> navigate(`/cart`)} className='relative cursor-pointer'>
        <div className='absolute -top-3 -right-3  bg-pink-500  text-white rounded-full w-5 h-5 flex items-center justify-center'>{carts?.length}</div>
        <SlBasket className="cursor-pointer hover:text-pink-500" size={28}/>
      </div>
      <User className="cursor-pointer hover:text-pink-500" size={32}/>
    </div>
  )
}

export default NavbarRight
