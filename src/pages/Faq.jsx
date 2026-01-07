import Breadcrumbs from '../components/common/Breadcrumbs';
import FaqContent from '../components/faq/FaqContent';

const Faq = () => {
  return (
    <main>
      <Breadcrumbs
        title="FAQS"
        items={[
          { label: 'Home', link: '/' },
          { label: 'FAQS' },
        ]}
      />

      <FaqContent />
    </main>
  );
};

export default Faq;
