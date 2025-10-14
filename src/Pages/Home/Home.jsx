import Hero from "../../components/Hero/Hero";
import Pricing from "../../components/Priceing/Priceing";
import Process from "../../components/Process/Process";
import Provide from "../../components/Provide/Provide";
import OurServices from "../../components/Services/Services";
import OurStory from "../../components/Story/Story";
import Testimonial from "../../components/Testimonial/Testimonial";

const Home = () => {
  return (
    <div>
      <section id="hero">
        <Hero />
      </section>
      <section id="services">
        {" "}
        <OurServices />
      </section>
      <section id="about">
        <OurStory />
        <Provide />
      </section>
      <div id="pricing">
        <Pricing />
      </div>
      <section id="process">
        <Process />
      </section>
      <section id="review">
        <Testimonial />
      </section>
    </div>
  );
};

export default Home;
