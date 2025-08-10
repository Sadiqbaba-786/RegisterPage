import React from 'react';
import { Navigate } from 'react-router-dom';

const PrivateRoute = ({ children }) => {

  // localStorage.getItem() is a Web Storage API method in JavaScript that lets you retrieve data stored in the browser’s local storage.
  const token = localStorage.getItem('token');

  // condition if value means token is true of false  i.e. : true means..childern false means <Navigate to="/login" />
  return token ? children : <Navigate to="/login" />;
};

export default PrivateRoute;
