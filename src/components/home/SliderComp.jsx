import Slider from "react-slick";

const SliderComp = () => {
  const settings = {
    //dots: true,
    infinite: true,
    speed: 500,
    autoplay: true,
    slidesToShow: 1,
    slidesToScroll: 1
  };

  return (
    <div>
      <Slider {...settings}>
        <div className="flex! items-center bg-[#F5F5F5] px-4 ">
            <div className=" ">
                <div className="text-6xl font-bold">Her Adımda Konfor, Her Stilde Güç</div>
                <div className="text-lg my-4 font-semibold">
                    Günlük hayatın temposuna uyum sağlayan bu ayakkabı, modern tasarımı ve hafif yapısıyla gün boyu konfor sunar.
                </div>
                <div className="border rounded-full cursor-pointer text-2xl w-[150px] h-13 flex items-center text-center justify-center bg-gray-200 hover:bg-gray-300">İncele</div>
            </div>
            <img className="w-100 h-100" src="./nike1.jpg" alt="hero-1" />
        </div>


         <div className="flex! items-center bg-[#F5F5F5] px-4 ">
            <div className=" ">
                <div className="text-6xl font-bold">Her Adımda Konfor, Her Stilde Güç</div>
                <div className="text-lg my-4 font-semibold">
                    Günlük hayatın temposuna uyum sağlayan bu ayakkabı, modern tasarımı ve hafif yapısıyla gün boyu konfor sunar.
                </div>
                <div className="border rounded-full cursor-pointer text-2xl w-[150px] h-13 flex items-center text-center justify-center bg-gray-200 hover:bg-gray-300">İncele</div>
            </div>
            <img className="w-100 h-100" src="./nike3.jpg" alt="hero-1" />
        </div>
  
      </Slider>
    </div>
  );
};

export default SliderComp;
