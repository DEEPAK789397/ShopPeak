
import Benefits from "../Components/Benefits"
import Categories from "../Components/Categories"
import Hero from "../Components/Hero"
import Promobanner from "../Components/Promobanner"
import TrendingProduct from "../Components/TrendingProduct"

function Home({ DarkMode }) {
    return (
        <div className={`min-h-screen ${DarkMode ? "bg-slate-950 text-white" : "bg-slate-50 text-slate-900"
            }`}>
            <Hero />
            <Benefits />
            <Categories />
            <TrendingProduct DarkMode={DarkMode} />
            <Promobanner />

        </div>
    )
}

export default Home
