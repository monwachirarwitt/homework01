import Productitem from "./ProductItem"

export default function ProductList (){
    return (
        <div className="border p-4 m-2">
            <h2 className="text-xl">Current Category : All,Amount : 20 </h2>
            <p>จำนวนสินค้า : </p>
            <Productitem />
        </div>
    )
}