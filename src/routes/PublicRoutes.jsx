import React from 'react';
import { Route } from 'react-router-dom';
import { PublicLayout } from '../components/layout/PublicLayout';
import { Home } from '../pages/public/Home';
import { InstitutionsList } from '../pages/public/InstitutionsList';
import { InstitutionDetails } from '../pages/public/InstitutionDetails';
import { RegistrationRequest } from '../pages/public/RegistrationRequest';

export const PublicRoutes = (
  <Route element={<PublicLayout />}>
    <Route index element={<Home />} />
    <Route path="catalogo" element={<InstitutionsList />} />
    <Route path="inst/:uuid" element={<InstitutionDetails />} />
    <Route path="cadastrar" element={<RegistrationRequest />} />
  </Route>
);
