import { useState } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../../redux/cartSlice";
import { useNavigate } from "react-router-dom";

const DetailComp = ({productDetail}) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [quantity, setQuantity] = useState(0);

    const increment = () => {
        if(quantity < productDetail?.rating?.count){
            setQuantity(quantity + 1);
        }
    }
    const decrement = () => {
        if(quantity > 0 )
        setQuantity(quantity - 1);
    }   

    const addBasket = () => {
        dispatch(addToCart({id: productDetail?.id, title: productDetail?.title, price: productDetail?.price, quantity: quantity, image: productDetail?.image}))
        navigate(`/cart`)
    }
    return (
        <div className="flex gap-10 my-10">
            <img className="w-700px h-700px object-cover" src={productDetail?.image} alt="detayresmi" />
            <div>
                <div className="text-4xl font-semibold">{productDetail?.title}</div>
                <div className="my-2 text-xl ">{productDetail?.description}</div>
                <div className="my-2 text-lg text-pink-500">Rating: {productDetail?.rating?.rate}</div>
                <div className=" my-2 text-lg text-pink-500">Count: {productDetail?.rating?.count}</div>
                <div className="text-5xl font-bold">{productDetail?.price} <span className="text-5xl font-bold text-green-500">$</span></div>
                <div className="flex items-center gap-5 my-10">
                    <div onClick={decrement} className="text-5xl cursor-pointer">-</div>
                    <input className="w-20 text-center my-4 text-4xl font-bold " type="text" value={quantity}/>
                    <div onClick={increment} className="text-5xl cursor-pointer">+</div>
                </div>
                <div onClick={addBasket} className="my-4 border text-2xl rounded-md bg-white font-bold w-200 h-16 flex items-center justify-center cursor-pointer hover:bg-pink-500 hover:text-white transition-all duration-300">SEPETE EKLE</div>
                <div onClick={addBasket} className="my-4 border text-2xl rounded-md bg-white font-bold w-200 h-16 flex items-center justify-center cursor-pointer hover:bg-pink-500 hover:text-white transition-all duration-300">HEMEN SATIN AL</div>
            </div>
        </div>
    );
};

export default DetailComp;