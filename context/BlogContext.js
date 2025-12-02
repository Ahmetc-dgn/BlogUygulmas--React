import React, { useState } from 'react';

const BlogContext = React.createContext();

export const BlogProvider = ({ children }) => {

  const [blogPost, setblogPost] = useState([{ title: 'Boks Kurus' }, { title: 'KickboksKursu' }]);

  
  const addblockpost = () => {
  
    setblogPost([...blogPost, { title: 'ufs kursu ' }]); 
  };
  

  return (
    <BlogContext.Provider value={{ data: blogPost, addblockpost }}>
      {children}
    </BlogContext.Provider>
  );
};

export default BlogContext;