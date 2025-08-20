import React from 'react';
const navItems = [
  {
    id: 1,
    name: "Home",
    path: "/",
  },
  {
    id: 2,
    name: "About",
    path: "/about",
  },
  {
    id: 3,
    name: "Services",
    path: "/services",
  },
  {
    id: 4,
    name: "Blog",
    path: "/blog",
  },
  {
    id: 5,
    name: "Contact",
    path: "/contact",
  },
];

const Navbar = () => {
    return (
        <nav>
            <ul className='flex'>
                {
                    navItems.map(item => <li key={item.id} className='mr-10'><a href={item.path}>{item.name}</a></li>)
                }
            </ul>
            {/* <ul className='flex'>
                <li><a href="/">Home</a></li>
                <li><a href="/about">About</a></li>
                <li><a href="/blog">Blog</a></li>
                <li><a href="/contact">Contact</a></li>
            </ul> */}
        </nav>
    );
};

export default Navbar;