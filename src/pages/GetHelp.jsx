import Breadcrumbs from '../components/common/Breadcrumbs';
import GetHelpIntro from '../components/get-help/GetHelpIntro';
import GetHelpForm from '../components/get-help/GetHelpForm';
import GetHelpContactInfos from '../components/get-help/GetHelpContactInfos';

const GetHelp = () => {
  return (
    <main>
      <Breadcrumbs
        title="Get Help"
        items={[
          { label: 'Home', link: '/' },
          { label: 'Get Help' },
        ]}
      />

      <GetHelpIntro />
      <GetHelpForm />
      <GetHelpContactInfos />
    </main>
  );
};

export default GetHelp;


