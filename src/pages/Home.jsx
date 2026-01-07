import Banner from '../components/home/Banner';
import Stats from '../components/home/Stats';
import About from '../components/home/About';
import WhyJoin from '../components/home/WhyJoin';
import Volunteer from '../components/home/Volunteer';
import Events from '../components/home/Events';
import Blog from '../components/home/Blog';
import Testimonial from '../components/home/Testimonial';

const Home = () => {
  return (
    <main className="overflow-hidden">
      <Banner />
      <Stats />
      <About />
      <WhyJoin />
      <Volunteer />
      <Events />
      <Blog />
      <Testimonial />
    </main>
  );
};

export default Home;

