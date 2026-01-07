import Breadcrumbs from '../components/common/Breadcrumbs';
import ProgramsList from '../components/programs/ProgramsList';
import ProgramsWhyJoin from '../components/programs/ProgramsWhyJoin';

const Programs = () => {
  return (
    <main>
      <Breadcrumbs
        title="Our Programs"
        items={[
          { label: 'Home', link: '/' },
          { label: 'Our Programs' },
        ]}
      />

      <ProgramsList />
      <ProgramsWhyJoin />
    </main>
  );
};

export default Programs;
