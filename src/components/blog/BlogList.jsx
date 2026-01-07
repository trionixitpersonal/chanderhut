import { Link } from 'react-router-dom';
import { ChevronsRight } from 'lucide-react';

const BlogList = () => {
  const blogs = [
    {
      id: 1,
      image: '/assets/img/blog-b-1.jpg',
      author: 'By Admin',
      category: 'Donation',
      title: 'Outstanding entrepreneurs and develop your skills.',
      excerpt:
        'When to Use Lorem Ipsum generally, lorem ipsum is best suited to keeping template fo looking bare or minimizing the distractions of the draft copy. Second, use lorem ipsum if you think placeholder text will distracting. in voluptate velit esse. Cursus libero viverra.',
    },
    {
      id: 2,
      image: '/assets/img/blog-b-2.jpg',
      author: 'By Admin',
      category: 'Donation',
      title: 'Best outstanding and develop your personal skills.',
      excerpt:
        'When to Use Lorem Ipsum generally, lorem ipsum is best suited to keeping template fo looking bare or minimizing the distractions of the draft copy. Second, use lorem ipsum if you think placeholder text will distracting. in voluptate velit esse. Cursus libero viverra.',
    },
    {
      id: 3,
      image: '/assets/img/blog-b-3.jpg',
      author: 'By Admin',
      category: 'Donation',
      title: 'Money markets rates finding the best account',
      excerpt:
        'When to Use Lorem Ipsum generally, lorem ipsum is best suited to keeping template fo looking bare or minimizing the distractions of the draft copy. Second, use lorem ipsum if you think placeholder text will distracting. in voluptate velit esse. Cursus libero viverra.',
    },
  ];

  return (
    <div>
      {blogs.map((blog) => (
        <div key={blog.id} className="ul-blog ul-blog-2 ul-blog-inner">
          <div className="ul-blog-img">
            <img src={blog.image} alt="Blog Image" />
          </div>
          <div className="ul-blog-txt">
            <div className="ul-blog-infos">
              {/* single info */}
              <div className="ul-blog-info">
                <span className="icon">
                  <i className="flaticon-account"></i>
                </span>
                <span className="text">{blog.author}</span>
              </div>
              {/* single info */}
              <div className="ul-blog-info">
                <span className="icon">
                  <i className="flaticon-price-tag"></i>
                </span>
                <span className="text">{blog.category}</span>
              </div>
            </div>
            <Link to="/blog-details" className="ul-blog-title">
              {blog.title}
            </Link>
            <p className="ul-blog-excerpt">{blog.excerpt}</p>
            <Link to="/blog-details" className="ul-btn">
              <ChevronsRight /> Read More
            </Link>
          </div>
        </div>
      ))}

      {/* Pagination */}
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
    </div>
  );
};

export default BlogList;
