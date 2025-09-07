import { useContext } from "react";
import { UserContext } from "../../contexts/UserContexts";
import chefImg from '../../assets/chef.webp';
import chef2Img from '../../assets/chef2.jpg';
import dineImg from '../../assets/dine.jpeg';
import diningImg from '../../assets/dining.jpeg';
import fineImg from '../../assets/fine.jpeg';
import fancyImg from '../../assets/fancy.jpeg';

const MainPage = () => {
  const { user } = useContext(UserContext);

  return (
    <main className="min-h-screen bg-white text-gray-900 pt-16">
      <h1>welcome, {user?.username}</h1>
      <p>This is your main page where you manage your tastes and explore endless possibilities</p>

      <div className="grid grid-cols-2 gap-6 justify-center items-center mt-6 [&>img]:w-[500px] [&>img]:h-60 [&>img]:object-cover">
        <img src={chefImg} alt="Chef" />
        <img src={dineImg} alt="Dine" />
        <img src={chef2Img} alt="Chef2" />
        <img src={fancyImg} alt="Fancy" />
        <img src={diningImg} alt="Dining" />
        <img src={fineImg} alt="Fine" />
      </div>
    </main>
  );
};

export default MainPage;
