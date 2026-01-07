import { useState } from 'react';

const FaqContent = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleItem = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  const faqItems = [
    {
      title: 'Recognition and Fulfillment',
      content:
        'Aonsectetur adipiscing elit Aenean scelerisque augue vitae consequat Juisque eget congue velit in cursus leo sodales the turpis euismod quis sapien euismod quis sapien the. E-learning is suitable for students, professionals, and anyone interested.',
    },
    {
      title: 'Why Join Us as a Volunteer?',
      content:
        'Aonsectetur adipiscing elit Aenean scelerisque augue vitae consequat Juisque eget congue velit in cursus leo sodales the turpis euismod quis sapien euismod quis sapien the. E-learning is suitable for students, professionals, and anyone interested.',
    },
    {
      title: 'Be Part of a Community',
      content:
        'Aonsectetur adipiscing elit Aenean scelerisque augue vitae consequat Juisque eget congue velit in cursus leo sodales the turpis euismod quis sapien euismod quis sapien the. E-learning is suitable for students, professionals, and anyone interested.',
    },
  ];

  return (
    <section className="ul-why-join ul-section-spacing">
      <div className="ul-container">
        <div className="row row-cols-md-2 row-cols-1 gy-4 align-items-center">
          <div className="col">
            <div className="ul-why-join-img">
              <img src="/assets/img/why-join.jpg" alt="Image" />
            </div>
          </div>

          {/* txt */}
          <div className="col">
            <div className="ul-why-join-txt">
              <span className="ul-section-sub-title">Join us</span>
              <h2 className="ul-section-title">Why We Need You Become a Volunteer</h2>
              <p className="ul-section-descr">
                We help companies develop powerful corporate social responsibility, grantmaking, and employee engagement strategies.
              </p>

              <div className="ul-accordion">
                {faqItems.map((item, index) => (
                  <div
                    key={index}
                    className={`ul-single-accordion-item ${openIndex === index ? 'open' : ''}`}
                  >
                    <div
                      className="ul-single-accordion-item__header"
                      onClick={() => toggleItem(index)}
                      role="button"
                      tabIndex={0}
                      onKeyPress={(e) => e.key === 'Enter' && toggleItem(index)}
                    >
                      <div className="left">
                        <h3 className="ul-single-accordion-item__title">{item.title}</h3>
                      </div>
                      <span className="icon">
                        <i className="flaticon-next"></i>
                      </span>
                    </div>

                    <div className="ul-single-accordion-item__body">
                      <p>{item.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqContent;
