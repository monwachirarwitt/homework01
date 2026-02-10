export default function Productitem(props){
const {el} = props 
console.log(props.el.image)

{
  return (
    <div className="flex flex-col gap-4 p-4">
      <div className="shadow max-w-[300px] text-center mx-auto flex flex-col gap-2">
        <img src={el.image} className="w-full" />
          <h1 className="text-2xl">{el.title}</h1>
          <p className="text-gray-400 text-xl">{el.price}</p>
          <p>{el.description}</p>
          <p>
            <button 
              className="p-3 bg-[rgb(0,0,0)] text-white cursor-pointer w-full text-[18px]">
            Add to Cart</button></p>
      </div>
    </div>
)}}