import Breadcrumbs from '../components/common/Breadcrumbs';
import BlogSidebar from '../components/blog/BlogSidebar';
import BlogList from '../components/blog/BlogList';

const Blog = () => {
  return (
    <main>
      <Breadcrumbs
        title="Blog Standard"
        items={[
          { label: 'Home', link: '/' },
          { label: 'Blog Standard' },
        ]}
      />

      <div className="ul-section-spacing">
        <div className="ul-container">
          <div className="ul-blog-grid">
            {/* Sidebar - Left */}
            <div className="ul-blog-sidebar">
              <BlogSidebar />
            </div>

            {/* Blog List - Right */}
            <div className="ul-blog-content">
              <BlogList />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Blog;
