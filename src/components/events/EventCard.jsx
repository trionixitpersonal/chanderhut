import { Link } from 'react-router-dom';
import { ChevronsRight } from 'lucide-react';

const EventCard = ({ id, image, date, month, title, description, venue }) => {
  return (
    <div className="col">
      <div className="ul-event ul-event--inner">
        <div className="ul-event-img">
          <img src={image} alt="Event Image" />
          <span className="date">
            {date} <span>{month}</span>
          </span>
        </div>
        <div className="ul-event-txt">
          <h3 className="ul-event-title">
            <Link to="/event-details">{title}</Link>
          </h3>
          <p className="ul-event-descr">{description}</p>
          <div className="ul-event-info">
            <span className="ul-event-info-title">Venue</span>
            <p className="ul-event-info-descr">{venue}</p>
          </div>
          <Link to="/event-details" className="ul-btn">
            <ChevronsRight /> Event Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
