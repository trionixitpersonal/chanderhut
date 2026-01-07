import { useState } from 'react';
import { Link } from 'react-router-dom';

const MissionVisionHistory = () => {
  const [activeTab, setActiveTab] = useState('tab-mission');

  const tabs = [
    {
      id: 'tab-mission',
      label: 'Our Mission',
      title: 'Where can I get some?',
      image: '/assets/img/mission-img.jpg',
      description: [
        'Integer lobortis, velit quis facilisis pellentesque, massa quam pretium ligula, eget mattis arcu elit at nisi. Nullam nec enim at urna tempor fringilla. Vestibulum sed nibh laoreet, vulputate nibh a, sollicitudin arcu. Nam tempus nisl arcu. Phasellus cursus et tellus eget tincidunt. Phasellus mattis sagittis luctus. Maecenas vel justo sollicitudin, laoreet mauris vitae, rutrum urna.',
      ],
      list: [
        'Suspendisse pulvinar orci vitae condimentum feugiat.',
        'Curabitur cursus sapien eu ex cursus ultrices ac nec purus.',
        'Duis vehicula elit ut placerat rutrum.',
        'Nunc et felis non neque vehicula porttitor.',
      ],
      secondDescription: 'Integer lobortis, velit quis facilisis pellentesque, massa quam pretium ligula, eget mattis arcu elit at nisi. Nullam nec enim at urna tempor fringilla. Vestibulum sed nibh laoreet, vulputate nibh a, sollicitudin arcu. Nam tempus nisl arcu. Phasellus cursus et tellus eget tincidunt. Phasellus mattis sagittis luctus. Maecenas vel justo sollicitudin, laoreet mauris vitae, rutrum urna.',
    },
    {
      id: 'tab-vision',
      label: 'Our Vision',
      title: 'Our Vision',
      image: '/assets/img/why-join.jpg',
      description: [
        'Integer lobortis, velit quis facilisis pellentesque, massa quam pretium ligula, eget mattis arcu elit at nisi. Nullam nec enim at urna tempor fringilla. Vestibulum sed nibh laoreet, vulputate nibh a, sollicitudin arcu. Nam tempus nisl arcu. Phasellus cursus et tellus eget tincidunt. Phasellus mattis sagittis luctus. Maecenas vel justo sollicitudin, laoreet mauris vitae, rutrum urna.',
      ],
      list: [
        'Suspendisse pulvinar orci vitae condimentum feugiat.',
        'Curabitur cursus sapien eu ex cursus ultrices ac nec purus.',
        'Duis vehicula elit ut placerat rutrum.',
        'Nunc et felis non neque vehicula porttitor.',
        'Suspendisse pulvinar orci vitae condimentum feugiat.',
        'Curabitur cursus sapien eu ex cursus ultrices ac nec purus.',
        'Duis vehicula elit ut placerat rutrum.',
        'Nunc et felis non neque vehicula porttitor.',
      ],
    },
    {
      id: 'tab-history',
      label: 'Our History',
      title: 'Our History',
      image: '/assets/img/contact-img.jpg',
      description: [
        'Integer lobortis, velit quis facilisis pellentesque, massa quam pretium ligula, eget mattis arcu elit at nisi. Nullam nec enim at urna tempor fringilla. Vestibulum sed nibh laoreet, vulputate nibh a, sollicitudin arcu. Nam tempus nisl arcu. Phasellus cursus et tellus eget tincidunt. Phasellus mattis sagittis luctus. Maecenas vel justo sollicitudin, laoreet mauris vitae, rutrum urna.',
        'Integer lobortis, velit quis facilisis pellentesque, massa quam pretium ligula, eget mattis arcu elit at nisi. Nullam nec enim at urna tempor fringilla. Vestibulum sed nibh laoreet, vulputate nibh a, sollicitudin arcu. Nam tempus nisl arcu. Phasellus cursus et tellus eget tincidunt. Phasellus mattis sagittis luctus. Maecenas vel justo sollicitudin, laoreet mauris vitae, rutrum urna.',
        'Integer lobortis, velit quis facilisis pellentesque, massa quam pretium ligula, eget mattis arcu elit at nisi. Nullam nec enim at urna tempor fringilla. Vestibulum sed nibh laoreet, vulputate nibh a, sollicitudin arcu. Nam tempus nisl arcu. Phasellus cursus et tellus eget tincidunt. Phasellus mattis sagittis luctus. Maecenas vel justo sollicitudin, laoreet mauris vitae, rutrum urna.',
      ],
    },
  ];

  const activeTabData = tabs.find((tab) => tab.id === activeTab) || tabs[0];

  return (
    <section className="ul-about-tabs ul-events ul-section-spacing pt-0">
      <div className="ul-container">
        <div className="ul-section-heading align-items-center wow animate__fadeInUp">
          <div className="left">
            <span className="ul-section-sub-title">Our Organization History</span>
            <h2 className="ul-section-title text-white">Charitics Information of Event Schedule</h2>
          </div>
          <Link to="/events" className="ul-btn">
            <i className="flaticon-fast-forward-double-right-arrows-symbol"></i> Donate Now
          </Link>
        </div>

        <div className="tab-group">
          <div className="ul-about-tabs-wrapper">
            {tabs.map((tab) => (
              <div
                key={tab.id}
                id={tab.id}
                className={`ul-tab ul-about-tab ${activeTab === tab.id ? 'active' : ''}`}
              >
                <div className="ul-about-tab-img">
                  <img src={tab.image} alt="Image" />
                </div>

                <div className="ul-about-tab-txt">
                  <h3 className="ul-about-tab-title">{tab.title}</h3>
                  {tab.description.map((desc, index) => (
                    <p key={index} className="ul-about-tab-descr">
                      {desc}
                    </p>
                  ))}
                  {tab.list && (
                    <ul className="ul-about-tab-list">
                      {tab.list.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  )}
                  {tab.secondDescription && (
                    <p className="ul-about-tab-descr">{tab.secondDescription}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="tab-navs ul-about-tabs-nav">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                className={`tab-nav ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="ul-events-vectors">
          <img src="/assets/img/events-vector-2.svg" alt="Events Image" className="vector-2" />
        </div>
      </div>
    </section>
  );
};

export default MissionVisionHistory;


