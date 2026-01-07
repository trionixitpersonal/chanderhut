import Breadcrumbs from '../components/common/Breadcrumbs';
import VolunteerIntro from '../components/volunteer/VolunteerIntro';
import VolunteerForm from '../components/volunteer/VolunteerForm';

const BecomeAVolunteer = () => {
  return (
    <main>
      <Breadcrumbs
        title="Become a Volunteer"
        items={[
          { label: 'Home', link: '/' },
          { label: 'Become a Volunteer' },
        ]}
      />

      <VolunteerIntro />
      <VolunteerForm />
    </main>
  );
};

export default BecomeAVolunteer;


