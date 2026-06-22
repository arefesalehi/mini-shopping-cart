import { useState } from "react"


const ProductCard = ({id, title, description, img, price, addTocart}) => {

    const[isOpen, setIsOpen]=useState(false)


  return (
    <div className="block bg-neutral-primary-soft bg-white shadow-xs p-6 border border-default rounded-xl max-w-xs">
      <a href="#">
        <img
          className="rounded-base w-full h-40"
          src={img}
          alt="pic"
          
        />
      </a>
      <a href="#">
        <h5 className="mt-6 mb-2 font-semibold text-heading text-xl tracking-tight">
          {title}
        </h5>
      </a>
      <p className="mb-6 text-body">
       {description}
  
      </p>
     


    <div className="flex justify-between items-center">
  <a
    href="#"
    className="inline-flex items-center bg-neutral-secondary-medium px-4 py-2.5 rounded-base"
  >
   {price.toLocaleString()}
  </a>



  

  <div className="relative"   onMouseLeave={() => setIsOpen(false)}>
    <button
      onClick={() => setIsOpen(!isOpen)}
      className="inline-flex items-center p-1.5 rounded-base"
      type="button"
    >
      ...
    </button>

    {isOpen && (
      <div className="-top-20 -left-52.5 z-10 absolute bg-gray-100 shadow-lg border border-black/5 rounded w-60">
        <ul className="p-2 font-medium text-body text-sm">
          <li >
            <a
            onClick={()=>addTocart(id)}
              href="#"
              className="block hover:bg-neutral-tertiary-medium p-2 rounded-md"
            >
              افزودن به سبد خرید
            </a>
          </li>
          <li>
            <a
              href="#"
              className="block hover:bg-neutral-tertiary-medium p-2 rounded-md"
            >
              افزودن به علاقه مندی ها
            </a>
          </li>
        </ul>
      </div>
    )}

 
  </div>
</div>
    </div>
  )
}

export default ProductCard
