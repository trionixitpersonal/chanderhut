import Accordion from '../ui/Accordion';
import { Award, UserPlus, Users } from 'lucide-react';

const ProgramsWhyJoin = () => {
  const accordionItems = [
    {
      title: 'Recognition and Fulfillment',
      content: 'Aonsectetur adipiscing elit Aenean scelerisque augue vitae consequat Juisque eget congue velit in cursus leo sodales the turpis euismod quis sapien euismod quis sapien the. E-learning is suitable for students, professionals, and anyone interested.',
      icon: <Award size={24} />,
    },
    {
      title: 'Why Join Us as a Volunteer?',
      content: 'Aonsectetur adipiscing elit Aenean scelerisque augue vitae consequat Juisque eget congue velit in cursus leo sodales the turpis euismod quis sapien euismod quis sapien the. E-learning is suitable for students, professionals, and anyone interested.',
      icon: <UserPlus size={24} />,
    },
    {
      title: 'Be Part of a Community',
      content: 'Aonsectetur adipiscing elit Aenean scelerisque augue vitae consequat Juisque eget congue velit in cursus leo sodales the turpis euismod quis sapien euismod quis sapien the. E-learning is suitable for students, professionals, and anyone interested.',
      icon: <Users size={24} />,
    },
  ];

  return (
    <section className="ul-why-join ul-section-spacing" style={{ paddingBottom: 0 }}>
      <div className="ul-why-join-wrapper ul-section-spacing">
        <div className="ul-container">
          <div className="row row-cols-md-2 row-cols-1 gy-4 align-items-center">
            <div className="col">
              <div className="ul-why-join-img">
                <img
                  src="/assets/Images/aged-care-homepage.webp"
                  alt="Image"
                />
              </div>
            </div>

            <div className="col">
              <div className="ul-why-join-txt">
                <span className="ul-section-sub-title">Join us</span>
                <h2 className="ul-section-title">
                  Why We Need You Become a Volunteer
                </h2>
                <p className="ul-section-descr">
                  We help companies develop powerful corporate social
                  responsibility, grantmaking, and employee engagement
                  strategies.
                </p>

                <Accordion items={accordionItems} defaultOpen={0} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProgramsWhyJoin;
