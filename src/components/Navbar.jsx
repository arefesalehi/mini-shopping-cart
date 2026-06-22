import { FaHeart } from 'react-icons/fa'
import { FaHome } from 'react-icons/fa'
import { FaBasketShopping } from 'react-icons/fa6'
import ShoppingCard from './ShoppingCard'
import { useState } from 'react'

const Navbar = ({ cart , removeAll, removeOne}) => {
  const [isOpenShoppingBasket, setIsOpenShoppingBasket] = useState(false)


  return (
    <>
      <nav className="bottom-5 z-20 fixed justify-center items-center bg-black/80 border-default border-b rounded-4xl w-[20%] text-white">
        <div className="flex flex-wrap justify-between items-center mx-auto p-4 max-w-7xl">
          <a
            href="https://flowbite.com/"
            className="flex items-center space-x-3 rtl:space-x-reverse"
          ></a>
          <div className="flex space-x-3 rtl:space-x-reverse md:space-x-0 md:order-2">
            <button
              data-collapse-toggle="navbar-sticky"
              type="button"
              className="md:hidden inline-flex justify-center items-center hover:bg-neutral-secondary-soft p-2 rounded-base focus:outline-none focus:ring-2 focus:ring-neutral-tertiary w-10 h-10 text-body hover:text-heading text-sm"
              aria-controls="navbar-sticky"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              <svg
                className="w-6 h-6"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-width="2"
                  d="M5 7h14M5 12h14M5 17h14"
                />
              </svg>
            </button>
          </div>
          <div
            className="hidden md:flex justify-between items-center md:order-1 w-full md:w-auto"
            id="navbar-sticky"
          >
            <ul className="flex md:flex-row flex-col rtl:space-x-reverse md:space-x-8 bg-neutral-secondary-soft md:bg-neutral-primary mt-4 md:mt-0 p-4 md:p-0 border border-default md:border-0 rounded-base font-medium">
              <li>
                <a
                  href="#"
                  className="block bg-brand md:bg-transparent md:p-0 px-3 py-2 rounded-sm text-white md:text-fg-brand"
                  ariaCurrent="page"
                >
                  {' '}
                  Logo{' '}
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="block bg-brand md:bg-transparent md:p-0 px-3 py-2 rounded-sm text-white md:text-fg-brand"
                  aria-current="page"
                >
                  {' '}
                  <FaHome />
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="block md:hover:bg-transparent md:dark:hover:bg-transparent hover:bg-neutral-tertiary md:p-0 px-3 py-2 md:border-0 rounded text-heading md:hover:text-fg-brand"
                >
                  <FaHeart className="relative" />{' '}
                  <span className="bottom-7 left-39.25 absolute flex justify-center items-center bg-red-700 rounded-[50%] w-4 h-4 text-xs">
                    2
                  </span>
                </a>
              </li>

              <li className="">
                <a
                  href="#"
                  className="block md:hover:bg-transparent md:dark:hover:bg-transparent hover:bg-neutral-tertiary md:p-0 px-3 py-2 md:border-0 rounded text-heading md:hover:text-fg-brand"
                >
                  <FaBasketShopping
                    className="relative"
                    onClick={() =>
                      setIsOpenShoppingBasket(!isOpenShoppingBasket)
                    }
                    
                  />
                  <span className="bottom-7 left-26.5 absolute flex justify-center items-center bg-red-700 rounded-[50%] w-4 h-4 text-xs">
                    {cart.length}
                  </span>
                </a>
              </li>
              <ShoppingCard
              removeAll={removeAll}
                cart={cart}
                removeOne={removeOne}
                isOpenShoppingBasket={isOpenShoppingBasket}
                setIsOpenShoppingBasket={setIsOpenShoppingBasket}
              />
            </ul>
          </div>
        </div>
      </nav>
    </>
  )
}

export default Navbar
