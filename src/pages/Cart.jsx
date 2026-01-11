import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { getCartTotal } from "../redux/cartSlice";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import CartComp from "../components/cart/CartComp";
import { ArrowLeft } from "lucide-react";

  
  
const Cart = () => {
  const dispatch = useDispatch();
  const {carts, totalAmount} =  useSelector(state => state.cart)
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(getCartTotal());
  },[dispatch,carts]) 


  return (
    <div>
        {
            carts?.length > 0 ? <div>
                {
                    carts.map((cart, i) => (
                        <CartComp key={i} cart={cart}/>
                      ))
                }
                <div className="flex items-center justify-end font-bold text-2xl my-10">TOPLAM TUTAR:  <span className="text-green-500 font-bold ml-1">{totalAmount}$</span></div>
            </div>
            : <div className="flex flex-col items-center">
               <div className="flex items-center justify-center my-15">
                 <div className="cursor-pointer text-4xl flex items-center justify-center font-bold text-center text-pink-500 border border-pink-500 rounded-2xl w-150 h-30 hover:bg-pink-500 hover:text-white">ŞU ANDA SEPETİNİZDE HERHANGİ BİR ÜRÜN YOKTUR
                 </div>
               </div>
                 <div className="flex items-center justify-center">
            <ArrowLeft size={40}/>
            <div onClick={()=> navigate(`/`)} className="cursor-pointer text-3xl flex items-center justify-center font-bold text-center text-pink-500 border border-pink-500 rounded-xl w-70 h-20 hover:bg-pink-500 hover:text-white">Anasayfaya Git</div> 
        </div>
            </div>
        }

      
    </div>
  );
};

export default Cart;