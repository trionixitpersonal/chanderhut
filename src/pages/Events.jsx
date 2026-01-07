import Breadcrumbs from '../components/common/Breadcrumbs';
import EventCard from '../components/events/EventCard';

const Events = () => {
  const events = [
    {
      id: 1,
      image: '/assets/img/event-img.jpg',
      date: '29',
      month: 'July',
      title: 'Manager Disapproved of the Most Recent Work.',
      description: 'Dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernaturaut',
      venue: '350 5th AveNew York, NY 118 United States',
    },
    {
      id: 2,
      image: '/assets/img/blog-b-1.jpg',
      date: '29',
      month: 'July',
      title: 'Manager Disapproved of the Most Recent Work.',
      description: 'Dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernaturaut',
      venue: '350 5th AveNew York, NY 118 United States',
    },
    {
      id: 3,
      image: '/assets/img/blog-b-2.jpg',
      date: '29',
      month: 'July',
      title: 'Manager Disapproved of the Most Recent Work.',
      description: 'Dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernaturaut',
      venue: '350 5th AveNew York, NY 118 United States',
    },
    {
      id: 4,
      image: '/assets/img/blog-3.jpg',
      date: '29',
      month: 'July',
      title: 'Manager Disapproved of the Most Recent Work.',
      description: 'Dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernaturaut',
      venue: '350 5th AveNew York, NY 118 United States',
    },
  ];

  return (
    <main>
      <Breadcrumbs
        title="Events"
        items={[
          { label: 'Home', link: '/' },
          { label: 'Events' },
        ]}
      />

      {/* EVENTS SECTION START */}
      <section className="ul-section-spacing">
        <div className="ul-container">
          <div className="ul-events-wrapper">
            <div className="row ul-bs-row row-cols-lg-2 row-cols-1">
              {events.map((event) => (
                <EventCard
                  key={event.id}
                  id={event.id}
                  image={event.image}
                  date={event.date}
                  month={event.month}
                  title={event.title}
                  description={event.description}
                  venue={event.venue}
                />
              ))}
            </div>
          </div>

          {/* PAGINATION SECTION START */}
          <div className="ul-pagination">
            <ul>
              <li>
                <a href="#">
                  <i className="flaticon-back"></i>
                </a>
              </li>
              <li className="pages">
                <a href="#" className="active">
                  1
                </a>
                <a href="#">2</a>
                <a href="#">3</a>
              </li>
              <li>
                <a href="#">
                  <i className="flaticon-next"></i>
                </a>
              </li>
            </ul>
          </div>
          {/* PAGINATION SECTION END */}
        </div>
      </section>
      {/* EVENTS SECTION END */}
    </main>
  );
};

export default Events;
