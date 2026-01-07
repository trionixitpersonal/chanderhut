import { Link } from 'react-router-dom';
import { ChevronsRight, Calendar, MapPin, Eye } from 'lucide-react';

const Events = () => {
  const events = [
    {
      image: '/assets/Images/event-img.jpg',
      date: '29',
      month: 'July',
      title: 'Manager Disapproved of the Most Recent Work.',
      description: 'Dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernaturaut',
      venue: '350 5th AveNew York, NY 118 United States',
    },
    {
      image: '/assets/Images/events-2.jpeg',
      date: '29',
      month: 'July',
      title: 'Manager Disapproved of the Most Recent Work.',
      description: 'Dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernaturaut',
      venue: '350 5th AveNew York, NY 118 United States',
    },
    {
      image: '/assets/Images/events-3.jpeg',
      date: '29',
      month: 'July',
      title: 'Manager Disapproved of the Most Recent Work.',
      description: 'Dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernaturaut',
      venue: '350 5th AveNew York, NY 118 United States',
    },
    {
      image: '/assets/Images/event-4.jpeg',
      date: '29',
      month: 'July',
      title: 'Manager Disapproved of the Most Recent Work.',
      description: 'Dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernaturaut',
      venue: '350 5th AveNew York, NY 118 United States',
    },
  ];

  return (
    <section className="ul-events ul-section-spacing pt-0">
      <div className="ul-container">
        <div className="ul-section-heading align-items-center wow animate__fadeInUp">
          <div className="left">
            <span className="ul-section-sub-title">
              <Eye size={18} />
              <span>Watch our Events</span>
            </span>
            <h2 className="ul-section-title text-white">
              Inspiring and Helping for Better Lifestyle
            </h2>
          </div>
          <Link to="/events" className="ul-btn">
            <ChevronsRight />
            Explore More
          </Link>
        </div>

        <div className="ul-events-wrapper">
          <div className="row ul-bs-row row-cols-lg-2 row-cols-1">
            {events.map((event, index) => (
              <div key={index} className="col wow animate__fadeInUp">
                <div className="ul-event">
                  <div className="ul-event-img">
                    <img src={event.image} alt="Event Image" />
                    <span className="date">
                      <Calendar size={16} />
                      <span className="date-text">
                        {event.date} <span>{event.month}</span>
                      </span>
                    </span>
                  </div>
                  <div className="ul-event-txt">
                    <h3 className="ul-event-title">
                      <Link to="/event-details">{event.title}</Link>
                    </h3>
                    <p className="ul-event-descr">{event.description}</p>
                    <div className="ul-event-info">
                      <span className="ul-event-info-title">
                        <MapPin size={16} />
                        <span>Venue</span>
                      </span>
                      <p className="ul-event-info-descr">{event.venue}</p>
                    </div>
                    <Link to="/event-details" className="ul-btn">
                      <ChevronsRight />
                      Event Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="ul-events-vectors">
        <img
          src="/assets/img/events-vector-1.png"
          alt="Events Image"
          className="vector-1"
        />
        <img
          src="/assets/img/events-vector-2.svg"
          alt="Events Image"
          className="vector-2"
        />
      </div>
    </section>
  );
};

export default Events;

