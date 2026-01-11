
const Sorting = ({setSort}) => {
    return (
        <div className="bg-gray-100 my-5 p-5 flex items-center justify-between">
            <span className="font-bold text-2xl">EN YENİ TREND VE MARKA ÜRÜNLER</span>
            <select onChange={(e)=>setSort(e.target.value)} className="bg-white py-3 px-5 rounded-full cursor-pointer" name="" id="">
                <option disabled value="">SEÇİNİZ</option>
                <option value="dec">Artan</option>
                <option value="inc">Azalan</option>
            </select>
        </div>
    );
}; 

export default Sorting;