import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const ProgramCard = ({ id, image, title, description }) => {
  return (
    <div className="col">
      <div className="ul-service ul-service--inner">
        <div className="ul-service-img">
          <img src={image} alt="Service Image" />
        </div>
        <div className="ul-service-txt">
          <h3 className="ul-service-title">
            <Link to="/program-details">{title}</Link>
          </h3>
          <p className="ul-service-descr">{description}</p>
          <Link to="/program-details" className="ul-service-btn">
            <ArrowUpRight size={16} /> View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProgramCard;
