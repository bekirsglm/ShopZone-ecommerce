import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { getDetailProduct } from "../redux/productSlice";
import { useEffect } from "react";
import DetailComp from "../components/detail/DetailComp";
import Loading from "../components/Loading";

const Detail = () => {
    const {id} = useParams();
    const dispatch = useDispatch();
    const {productDetail, productDetailStatus} = useSelector(state => state.products)

    useEffect(()=>{
        dispatch(getDetailProduct(id))
    },[dispatch])
   
  return (
    <div>
        {
            productDetail === "LOADING" ?  <Loading /> :<DetailComp productDetail={productDetail} /> 
        }
        
    </div>
  );
};

export default Detail;