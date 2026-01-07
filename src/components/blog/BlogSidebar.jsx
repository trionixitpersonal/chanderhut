import { Link } from 'react-router-dom';
import { Calendar, Search } from 'lucide-react';

const BlogSidebar = () => {
  const categories = [
    { name: 'Charity', count: 8 },
    { name: 'Crowdfunding', count: 11 },
    { name: 'Industries', count: 18 },
    { name: 'Innovations', count: 11 },
    { name: 'Technology', count: 7 },
  ];

  const recentPosts = [
    {
      id: 1,
      image: '/assets/img/blog-2.jpg',
      title: 'There are many vario ns of passages of',
      date: 'May 12, 2025',
    },
    {
      id: 2,
      image: '/assets/img/blog-1.jpg',
      title: 'There are many vario ns of passages of',
      date: 'May 12, 2025',
    },
    {
      id: 3,
      image: '/assets/img/blog-3.jpg',
      title: 'There are many vario ns of passages of',
      date: 'May 12, 2025',
    },
  ];

  const tags = [
    'Crowdfunding',
    'Innovations',
    'Justice',
    'Lead',
    'Startup',
    'Technology',
    'Market',
    'Court',
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    // Handle search functionality
  };

  return (
    <div className="ul-inner-sidebar">
      {/* Search Widget */}
      <div className="ul-inner-sidebar-widget ul-inner-sidebar-search">
        <h3 className="ul-inner-sidebar-widget-title">Search</h3>
        <div className="ul-inner-sidebar-widget-content">
          <form action="#" className="ul-blog-search-form" onSubmit={handleSearch}>
            <input
              type="search"
              name="blog-search"
              id="ul-blog-search"
              placeholder="Search Here"
            />
            <button type="submit">
              <span className="icon">
                <Search size={20} />
              </span>
            </button>
          </form>
        </div>
      </div>

      {/* Categories Widget */}
      <div className="ul-inner-sidebar-widget categories">
        <h3 className="ul-inner-sidebar-widget-title">Categories</h3>
        <div className="ul-inner-sidebar-widget-content">
          <div className="ul-inner-sidebar-categories">
            {categories.map((category, index) => (
              <Link key={index} to="/donations">
                {category.name} <span>({category.count})</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Posts Widget */}
      <div className="ul-inner-sidebar-widget posts">
        <h3 className="ul-inner-sidebar-widget-title">Recent Posts</h3>
        <div className="ul-inner-sidebar-widget-content">
          <div className="ul-inner-sidebar-posts">
            {recentPosts.map((post) => (
              <div key={post.id} className="ul-inner-sidebar-post">
                <div className="img">
                  <img src={post.image} alt="Post Image" />
                </div>
                <div className="txt">
                  <h4 className="title">
                    <Link to="/blog-details">{post.title}</Link>
                  </h4>
                  <span className="date">
                    <span>{post.date}</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tags Widget */}
      <div className="ul-inner-sidebar-widget tags">
        <h3 className="ul-inner-sidebar-widget-title">Tag Cloud</h3>
        <div className="ul-inner-sidebar-widget-content">
          <div className="ul-inner-sidebar-tags">
            {tags.map((tag, index) => (
              <Link key={index} to="/donations">
                {tag}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogSidebar;
