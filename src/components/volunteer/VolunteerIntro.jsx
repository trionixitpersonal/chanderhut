import Accordion from '../ui/Accordion';
import { Award, UserPlus, Users } from 'lucide-react';

const VolunteerIntro = () => {
  const accordionItems = [
    {
      title: 'Recognition and Fulfillment',
      content:
        'Experience the satisfaction of making a meaningful impact in your community. Our volunteers receive recognition for their contributions and gain a sense of fulfillment from helping those in need.',
      icon: <Award size={24} />,
    },
    {
      title: 'Why Join Us as a Volunteer?',
      content:
        'Join a community of compassionate individuals dedicated to creating positive change. You\'ll develop new skills, build meaningful relationships, and be part of transformative initiatives.',
      icon: <UserPlus size={24} />,
    },
    {
      title: 'Be Part of a Community',
      content:
        'Connect with like-minded individuals who share your passion for helping others. Build lasting friendships while working together towards common goals.',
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
                <img src="/assets/img/why-join.jpg" alt="Volunteer Image" />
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
                  responsibility, grantmaking, and employee engagement strategies.
                  Join our team of dedicated volunteers and make a real difference
                  in people's lives.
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

export default VolunteerIntro;


