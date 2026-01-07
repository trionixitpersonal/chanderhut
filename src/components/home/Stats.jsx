const Stats = () => {
  const statsData = [
    { icon: 'flaticon-costumer', number: '260+', text: 'Total Happy Children' },
    { icon: 'flaticon-team', number: '110+', text: 'Total Our Volunteer' },
    { icon: 'flaticon-package', number: '190+', text: 'Our Products & Gifts' },
    { icon: 'flaticon-relationship', number: '560+', text: 'Worldwide Donor' },
  ];

  return (
    <div className="ul-stats ul-section-spacing">
      <div className="ul-container">
        {/* heading */}
        <div className="ul-section-heading text-center wow animate__fadeInUp">
          <div className="left">
            <h2 className="ul-section-title text-white">Our Working Progress</h2>
          </div>
        </div>

        <div className="ul-stats-wrapper wow animate__fadeInUp">
          <div
            className="row row-cols-md-4 row-cols-sm-3 row-cols-2 row-cols-xxs-1 ul-bs-row justify-content-center"
          >
            {statsData.map((stat, index) => (
              <div key={index} className="col">
                <div className="ul-stats-item">
                  <i className={stat.icon}></i>
                  <span className="number">{stat.number}</span>
                  <span className="txt">{stat.text}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Stats;

