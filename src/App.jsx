
import Home from "./Pages/Home"
import Shop from "./Pages/Shop"
import Cart from "./Pages/Cart"
import Productdetails from "./Pages/ProductDetails"
import WishList from "./Pages/WishList"
import Navbar from "./Components/Navbar"
import Footer from "./Components/Footer"
import { Route, Routes } from 'react-router-dom'
import { useEffect, useState } from "react"
import Mobiles from "./Pages/Mobiles"
import Laptops from "./Pages/Laptops"
import { useDispatch } from "react-redux"
import { FetchProducts } from "./redux/ProductSlice"
import ScrollToTop from "./Components/ScrollTop"
import Electronics from "./Pages/Electronics"
import Fashion from "./Pages/Fashion"

import About from "./Pages/About"
import Contact from "./Pages/Contact"
import Categories from "./Components/Categories"
import Gaming from "./Pages/Gaming"
import Watches from "./Pages/Watches"
import Shoes from "./Pages/Shoes"
import Accessories from "./Pages/Accessories"
import Beauty from "./Pages/Beauty"
import Login from "./Pages/Login"
import ProtectedRoute from './Components/ProtectedRoute'
import Signup from "./Pages/SignUp"
import ForgotPassword from "./Pages/Forgot"
import MyProfile from "./Pages/Myprofile"
import Myorders from "./Pages/Myorders"
import AccountSetting from "./Pages/AccountSetting"

const App = () => {
  const [Search, SetSearch] = useState("")
  const [DarkMode, SetDarkMode] = useState(false)
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(FetchProducts())
  }, [dispatch])

  return (
    <div>
      <Navbar Search={Search} SetSearch={SetSearch} DarkMode={DarkMode} SetDarkMode={SetDarkMode} />

      <main className="pt-32 pb-20">
        <ScrollToTop />
        <Routes>

          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/about" element={<About DarkMode={DarkMode} />} />
          <Route path="/contact" element={<Contact DarkMode={DarkMode} />} />

          {/* Protected Routes */}
          <Route path='/' element={<Home />} />

          <Route path="/shop" element={

            <Shop Search={Search} DarkMode={DarkMode} />

          } />

          <Route path="/cart" element={

            <Cart DarkMode={DarkMode} />

          } />
          <Route path="/wishlist" element={

            <WishList DarkMode={DarkMode} />

          } />

          <Route path="/mobiles" element={

            <Mobiles DarkMode={DarkMode} />

          } />

          <Route path="/laptops" element={

            <Laptops DarkMode={DarkMode} />

          } />

          <Route path="/electronics" element={

            <Electronics Search={Search} DarkMode={DarkMode} />

          } />

          <Route path="/fashion" element={

            <Fashion Search={Search} DarkMode={DarkMode} />

          } />

          <Route path="/profile" element={

            <MyProfile />

          } />

          <Route path="/categories" element={

            <Categories />

          } />

          <Route path="/gaming" element={

            <Gaming />

          } />

          <Route path="/watches" element={

            <Watches Search={Search} />

          } />

          <Route path="/shoes" element={

            <Shoes Search={Search} />

          } />

          <Route path="/access" element={

            <Accessories Search={Search} />

          } />

          <Route path="/beauty" element={

            <Beauty Search={Search} />

          } />

          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot" element={<ForgotPassword />} />
          <Route path="/product/:id" element={<Productdetails />} />
          <Route path="/myorders" element={<Myorders />} />
          <Route path="/account" element={<AccountSetting />} />

        </Routes>
      </main>

      <Footer />
    </div>
  )
}

export default App
