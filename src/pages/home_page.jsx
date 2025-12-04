import Hero from '../Components/Hero';
import Service from '../Components/Service';
import About from '../Components/About';
import Work_start from '../Components/Work_start';
import Recent_projcet from '../Components/Recent_projcet';
import FAQ from '../Components/FAQ';
import Review from '../Components/Review';
import Latest_blog from '../Components/Latest_blog';
import Get_to_touch from '../Components/Get_to_touch';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import ScrollToTop from '../Components/Scrolltotop';


const Home_page = () => {
  return (
    <>
    <Navbar/>
    <ScrollToTop/>
      <Hero />
      <Service />
      <About />
      <Work_start />
      <Recent_projcet />
      <FAQ />
      <Review />
      <Latest_blog />
      <Get_to_touch />
      <Footer/>
    </>
  );
};

export default Home_page;
