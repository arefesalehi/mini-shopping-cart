import { MdDelete } from 'react-icons/md'

const ShoppingCard = ({ isOpenShoppingBasket,setIsOpenShoppingBasket, cart, removeAll, removeOne }) => {
  return (
    <>
      <div
     onMouseLeave={()=>setIsOpenShoppingBasket(false)}
        className={` ${
          isOpenShoppingBasket ? 'flex' : 'hidden'
        } right-66 bottom-15.5 absolute  flex-col gap-2 bg-white px-3 pb-5 rounded-xl w-80 text-black`}
      >
        <h1 className="py-2">سبد خرید ({cart.length})</h1>
           
        {cart.map((product) => {
          return (
            <div className="flex">
              <span>
                <img
                  className="w-30 h-20"
                  src="/images/pngtree-wolf-logo-png-image_2306634.jpg"
                  alt=""
                />
              </span>
              <span className="flex flex-col w-full">
                <h1>{product.title}</h1>
                <h3>{product.description}</h3>
                <div className="flex justify-between items-center">
                  <span>{product.price.toLocaleString()}</span>
                  <span>
                    <MdDelete onClick={()=>removeOne(product.id)}  className="ml-3 text-red-700" />
                  </span>
                </div>
              </span>
            </div>
          )
        })}
        {cart.length !== 0 && (
          <div className="flex justify-between items-center">
            <div
              onClick={removeAll}
              className="bg-red-600 mt-3 p-2 rounded-xl text-white text-xs"
            >
              پاکسازی سبد خرید
            </div>
            <span className="mt-3 ml-2">
              مبلغ کل :{' '}
              <span className="text-green-700">
                {cart
                  .reduce((prev, curr) => prev + curr.price, 0)
                  .toLocaleString()}
              </span>{' '}
            </span>
          </div>
        )}
      </div>
    </>
  )
}

export default ShoppingCard
