import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { CiSearch } from 'react-icons/ci'
import { IoIosCall, IoMdHeart } from 'react-icons/io'
import { LuScan } from 'react-icons/lu'
import { FaCartShopping, FaLocationDot } from 'react-icons/fa6'
import { MdEmail } from 'react-icons/md'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <nav className='shadow-md border-b border-gray-300 flex justify-around py-5 items-center'>
        <ul className='flex gap-20 items-center'>
          <li>Home</li>
          <li>About us</li>
          <li>Shop</li>
          <li>Pages</li>
        </ul>
        <img src="https://wptheme.co.in/organic-html/images/header1/logo.png" alt=""  className=''/>
        <ul className='flex gap-20 items-center'>
          <li>Gallery</li>
          <li>Blog</li>
          <li>Contact us</li>
          <li><CiSearch /></li>
        </ul>
      </nav>
      <section className='flex mx-40 py-10'>
        <div className='pl-10 flex flex-col gap-15 py-10 text-lg'>
          <div className='flex flex-col gap-5'>
          <h1 className='text-2xl font-semibold relative right-5'>HIGHLIGHTS</h1>
          <ul className='flex flex-col gap-5 list-disc py-5'>
            <li>Deals of the days</li>
            <li>Free Shipping</li>
            <li>Best Sellers</li>
            <li>Feature Products</li>
          </ul>
          </div>
          <div className='flex flex-col gap-5'>
          <h1 className='text-2xl font-semibold relative right-5'>CATEGORY</h1>
          <ul className='flex flex-col gap-5 list-disc py-5'>
            <li>Vegetables</li>
            <li>Fruits</li>
            <li>Meats</li>
            <li>Dried Foods</li>
            <li>Organic Juices</li>
          </ul>
          </div>
          <div className='flex flex-col gap-5'>
            <h1 className='text-2xl font-semibold relative right-5'>BEST SELLERS</h1>
            <div className='flex items-center relative right-5 gap-3'>
              <img src="https://wptheme.co.in/organic-html/images/product/01.png" alt="" className='w-30 border border-gray-200' />
              <ul>
                <p>Title Here</p>
                <p>Vegetables</p>
                <ul className='flex gap-3 py-5'>
                  <li className='border border-gray-300 p-2 rounded-full'><IoMdHeart /></li>
                  <li className='border border-gray-300 p-2 rounded-full'><LuScan /></li>
                  <li className='border border-gray-300 p-2 rounded-full'><FaCartShopping /></li>
                </ul>
              </ul>
            </div>
            <div className='flex items-center relative right-5 gap-3'>
              <img src="https://wptheme.co.in/organic-html/images/product/01.png" alt="" className='w-30 border border-gray-200' />
              <ul>
                <p>Title Here</p>
                <p>Vegetables</p>
                <ul className='flex gap-3 py-5'>
                  <li className='border border-gray-300 p-2 rounded-full'><IoMdHeart /></li>
                  <li className='border border-gray-300 p-2 rounded-full'><LuScan /></li>
                  <li className='border border-gray-300 p-2 rounded-full'><FaCartShopping /></li>
                </ul>
              </ul>
            </div>
            <div className='flex items-center relative right-5 gap-3'>
              <img src="https://wptheme.co.in/organic-html/images/product/01.png" alt="" className='w-30 border border-gray-200' />
              <ul>
                <p>Title Here</p>
                <p>Vegetables</p>
                <ul className='flex gap-3 py-5'>
                  <li className='border border-gray-300 p-2 rounded-full'><IoMdHeart /></li>
                  <li className='border border-gray-300 p-2 rounded-full'><LuScan /></li>
                  <li className='border border-gray-300 p-2 rounded-full'><FaCartShopping /></li>
                </ul>
              </ul>
            </div>
            <div className='flex items-center relative right-5 gap-3'>
              <img src="https://wptheme.co.in/organic-html/images/product/01.png" alt="" className='w-30 border border-gray-200' />
              <ul>
                <p>Title Here</p>
                <p>Vegetables</p>
                <ul className='flex gap-3 py-5'>
                  <li className='border border-gray-300 p-2 rounded-full'><IoMdHeart /></li>
                  <li className='border border-gray-300 p-2 rounded-full'><LuScan /></li>
                  <li className='border border-gray-300 p-2 rounded-full'><FaCartShopping /></li>
                </ul>
              </ul>
            </div>
            <h1 className='text-3xl font-semibold relative right-5 pt-10'>TAGS</h1>
            <div className='grid grid-cols-3 gap-2 relative right-5 py-5'>
              <p className='bg-gray-200 rounded-4xl px-10 flex items-center justify-center h-10'>Vegetables</p>
              <p className='bg-gray-200 rounded-4xl flex items-center justify-center h-10'>Fruits</p>
              <p className='bg-gray-200 rounded-4xl flex items-center justify-center h-10'>Meat</p>
              <p className='bg-gray-200 rounded-4xl flex items-center justify-center h-10'>Dried Food</p>
              <p className='bg-gray-200 rounded-4xl flex items-center justify-center h-10'>Healthy</p>
              <p className='bg-gray-200 rounded-4xl flex items-center justify-center h-10'>Fish</p>
              <p className='bg-gray-200 rounded-4xl flex items-center justify-center h-10'>Gym Food</p>
            </div>
          </div>
        </div>
        <div className='grid grid-cols-3 gap-x-5 gap-y-5 items-start self-start'>
          <ul className='border border-gray-200 flex flex-col items-center rounded-xl h-fit self-start'>
            <img src="https://wptheme.co.in/organic-html/images/product/01.png" alt="" className=' p-4 border border-gray-200'/>
            <h1 className='text-2xl font-semibold mt-3'>Tomato</h1>
            <p className='text-orange-600 font-bold text-2xl mb-3'>$90.00</p>
          </ul>
          <ul className=' border border-gray-200 flex flex-col items-center rounded-xl h-fit self-start'>
            <img src="https://wptheme.co.in/organic-html/images/product/01.png" alt="" className=' p-4 border-b border-gray-200'/>
            <h1 className='text-2xl font-semibold mt-3'>Tomato</h1>
            <p className='text-orange-600 font-bold text-2xl mb-3'>$90.00</p>
          </ul>
          <ul className=' border border-gray-200 flex flex-col items-center rounded-xl h-fit self-start'>
            <img src="https://wptheme.co.in/organic-html/images/product/01.png" alt="" className=' p-4 border-b border-gray-200'/>
            <h1 className='text-2xl font-semibold mt-3'>Tomato</h1>
            <p className='text-orange-600 font-bold text-2xl mb-3'>$90.00</p>
          </ul>
          <ul className=' border border-gray-200 flex flex-col items-center rounded-xl h-fit self-start'>
            <img src="https://wptheme.co.in/organic-html/images/product/01.png" alt="" className=' p-4 border-b border-gray-200'/>
            <h1 className='text-2xl font-semibold mt-3'>Tomato</h1>
            <p className='text-orange-600 font-bold text-2xl mb-3'>$90.00</p>
          </ul>
          <ul className=' border border-gray-200 flex flex-col items-center rounded-xl h-fit self-start'>
            <img src="https://wptheme.co.in/organic-html/images/product/01.png" alt="" className=' p-4 border-b border-gray-200'/>
            <h1 className='text-2xl font-semibold mt-3'>Tomato</h1>
            <p className='text-orange-600 font-bold text-2xl mb-3'>$90.00</p>
          </ul>
          <ul className=' border border-gray-200 flex flex-col items-center rounded-xl h-fit self-start'>
            <img src="https://wptheme.co.in/organic-html/images/product/01.png" alt="" className=' p-4 border-b border-gray-200'/>
            <h1 className='text-2xl font-semibold mt-3'>Tomato</h1>
            <p className='text-orange-600 font-bold text-2xl mb-3'>$90.00</p>
          </ul>
          <ul className=' border border-gray-200 flex flex-col items-center rounded-xl h-fit self-start'>
            <img src="https://wptheme.co.in/organic-html/images/product/01.png" alt="" className=' p-4 border-b border-gray-200'/>
            <h1 className='text-2xl font-semibold mt-3'>Tomato</h1>
            <p className='text-orange-600 font-bold text-2xl mb-3'>$90.00</p>
          </ul>
          <ul className=' border border-gray-200 flex flex-col items-center rounded-xl h-fit self-start'>
            <img src="https://wptheme.co.in/organic-html/images/product/01.png" alt="" className=' p-4 border-b border-gray-200'/>
            <h1 className='text-2xl font-semibold mt-3'>Tomato</h1>
            <p className='text-orange-600 font-bold text-2xl mb-3'>$90.00</p>
          </ul>
          <ul className=' border border-gray-200 flex flex-col items-center rounded-xl h-fit self-start'>
            <img src="https://wptheme.co.in/organic-html/images/product/01.png" alt="" className=' p-4 border-b border-gray-200'/>
            <h1 className='text-2xl font-semibold mt-3'>Tomato</h1>
            <p className='text-orange-600 font-bold text-2xl mb-3'>$90.00</p>
          </ul>
          <ul className=' border border-gray-200 flex flex-col items-center rounded-xl h-fit self-start'>
            <img src="https://wptheme.co.in/organic-html/images/product/01.png" alt="" className=' p-4 border-b border-gray-200'/>
            <h1 className='text-2xl font-semibold mt-3'>Tomato</h1>
            <p className='text-orange-600 font-bold text-2xl mb-3'>$90.00</p>
          </ul>
          <ul className=' border border-gray-200 flex flex-col items-center rounded-xl h-fit self-start'>
            <img src="https://wptheme.co.in/organic-html/images/product/01.png" alt="" className=' p-4 border-b border-gray-200'/>
            <h1 className='text-2xl font-semibold mt-3'>Tomato</h1>
            <p className='text-orange-600 font-bold text-2xl mb-3'>$90.00</p>
          </ul>
          <ul className=' border border-gray-200 flex flex-col items-center rounded-xl h-fit self-start'>
            <img src="https://wptheme.co.in/organic-html/images/product/01.png" alt="" className=' p-4 border-b border-gray-200'/>
            <h1 className='text-2xl font-semibold mt-3'>Tomato</h1>
            <p className='text-orange-600 font-bold text-2xl mb-3'>$90.00</p>
          </ul>
        </div>
      </section>
      <section className='bg-blue-950 py-20 px-40'>
          <div className='flex justify-between items-center'>
            <img src="https://wptheme.co.in/organic-html/images/header1/logo.png" alt="" />
            <ul className='flex gap-3 items-center justify-center'>
            <h1 className='text-orange-600 text-3xl font-semibold'>NEWSLETTER</h1>
            <input type="text" placeholder='Email' className='bg-blue-800 p-3 w-130 text-gray-200 rounded-4xl'/>
            </ul>
            <button className='bg-purple-900 h-12 text-white text-xl px-10 rounded-4xl'>Subscibe Now</button>
          </div>
        <div className='flex justify-between text-white text-lg py-5'>
          <div className='w-100'>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam congue quis quam eget efficitur. Vestibulum venenatis tortor ipsum, at venenatis tellus aliquet eu. Orci varius natoque penatibus...</p>
            <ul className='flex gap-3 items-center py-2'>
              <FaLocationDot />
              <li>No 60 Lorem Street 6/2 Lushiana city, India.</li>
            </ul>
            <ul className='flex gap-3 items-center py-1'>
              <IoIosCall />
              <li>Phone +123 456 7890</li>
            </ul>
            <ul className='flex gap-3 items-center py-1'>
              <MdEmail />
              <li>Email-organicfoodsfruits@gmail.com</li>
            </ul>
          </div>
          <div>
            <h1  className='text-orange-600 text-xl pb-5 font-semibold'>CATEGORIES</h1>
            <ul className='grid gap-3'>
              <li>Vegetables</li>
              <li>Fruits</li>
              <li>Meats</li>
              <li>Organic Foods</li>
              <li>Others</li>
            </ul>
          </div>
          <div className=''>
            <h1 className='text-orange-600 text-xl pb-5 font-semibold'>MY ACCOUNT</h1>
            <ul className='grid gap-3'>
              <li>My Account</li>
              <li>Discount</li>
              <li>Person information</li>
              <li>Order History</li>
              <li>Wishlist</li>
            </ul>
          </div>
          <div>
            <h1 className='text-orange-600 text-xl pb-5 font-semibold'>STAY CONNECTED</h1>
            <ul className='grid gap-3'>
              <li>Facebook</li>
              <li>Twitter</li>
              <li>Google</li>
              <li>Youtube</li>
              <li>Linked In</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}

export default App
