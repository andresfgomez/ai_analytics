import React from 'react';
import { RouterProvider } from 'react-router';
import { router } from './routes';
import { FilterProvider } from './context/FilterContext';

export default function App() {
  return (
    <FilterProvider>
      <RouterProvider router={router} />
    </FilterProvider>
  );
}
