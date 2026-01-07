import Breadcrumbs from '../components/common/Breadcrumbs';
import AboutContent from '../components/about/AboutContent';
import AboutStats from '../components/about/AboutStats';
import MissionVisionHistory from '../components/about/MissionVisionHistory';
import AboutTestimonial from '../components/about/AboutTestimonial';

const About = () => {
  return (
    <main>
      <Breadcrumbs
        title="About Us"
        items={[
          { label: 'Home', link: '/' },
          { label: 'About Us' },
        ]}
      />

      <AboutContent />
      <AboutStats />
      <MissionVisionHistory />
      <AboutTestimonial />
    </main>
  );
};

export default About;


