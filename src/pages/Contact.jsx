import Breadcrumbs from '../components/common/Breadcrumbs';
import ContactInfos from '../components/contact/ContactInfos';
import ContactMap from '../components/contact/ContactMap';
import ContactForm from '../components/contact/ContactForm';

const Contact = () => {
  return (
    <main>
      <Breadcrumbs
        title="Contact us"
        items={[
          { label: 'Home', link: '/' },
          { label: 'Contact us' },
        ]}
      />

      <ContactInfos />
      <ContactMap />
      <ContactForm />
    </main>
  );
};

export default Contact;
