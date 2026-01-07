import { Link } from 'react-router-dom';
import { ChevronsRight, DollarSign, HeartHandshake, Gift } from 'lucide-react';
import DonateForm from '../ui/DonateForm';

const Volunteer = () => {
  return (
    <section className="ul-volunteer">
      <div className="row row-cols-md-2 row-cols-1 g-0">
        <div className="col">
          <div className="ul-volunteer-block">
            <h2 className="ul-volunteer-title">Become A Volunteer</h2>
            <p className="ul-volunteer-descr">
              Dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas
              sit The aspernaturaut odit aut fugit, sed quia consequuntur.
              Nonprofits around the world apply
            </p>
            <ul className="ul-volunteer-list">
              <li>
                <DollarSign size={18} />
                <span>Donate Money</span>
              </li>
              <li>
                <HeartHandshake size={18} />
                <span>Handle With Care</span>
              </li>
              <li>
                <Gift size={18} />
                <span>Donate Money</span>
              </li>
            </ul>
            <Link to="/become-a-volunteer" className="ul-btn">
              <ChevronsRight />
              Become A Volunteer
            </Link>
          </div>
        </div>

        <div className="col">
          <div className="ul-volunteer-block ul-donate-form-wrapper-2">
            <h2 className="ul-volunteer-title">Send a Gift For Children's</h2>
            <p className="ul-volunteer-descr">
              Dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas
              sit The aspernaturaut odit aut fugit, sed quia
            </p>
            <DonateForm />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Volunteer;

