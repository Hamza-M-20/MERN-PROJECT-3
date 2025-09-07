import sushiImg from '../../assets/sushi.jpeg';
import steakImg from '../../assets/steak.jpeg';
import pastaImg from '../../assets/pasta.jpeg';
import fettucineImg from '../../assets/fettucine.jpeg';
import pizzaImg from '../../assets/pizza.jpg';
import lobsterImg from '../../assets/lobster.jpeg';

const Home = () => {
    return (
        <main className="w-full  min-h-screen bg-white text-gray-900 text-center">
            <h1 className='text-3xl font-bold mb-4'>Welcome to the Restaurant App!</h1>
            <p>Sign In or Sign up to experience the world of flavors</p>
            <div className='grid grid-cols-2 gap-x-4 gap-y-2 justify-center items-center mt-6 [&>img]:w-[500px] [&>img]:h-60 [&>img]:object-cover' >
                <img src={sushiImg} alt='Sushi' />
                <img src={steakImg} alt='Steak' />
                <img src={pastaImg} alt='Pasta' />
                <img src={fettucineImg} alt='fettucine'/>
                <img src={lobsterImg} alt='Lobster'/>
                <img src={pizzaImg} alt='Pizza' />
            </div>
        </main>
    )
}
export default Home;