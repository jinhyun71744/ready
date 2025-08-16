import { ROUTE_PATH } from '@/constants/route';
import HomePage from '@/pages/HomePage';
import NotFound from '@/pages/NotFoundPage';
import PostDetailPage from '@/pages/PostDetailPage';
import PostFormPage from '@/pages/PostFormPage';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={ROUTE_PATH.HOME} element={<HomePage />} />
        <Route path={ROUTE_PATH.POST_DETAIL} element={<PostDetailPage />} />
        <Route path={ROUTE_PATH.WRITE} element={<PostFormPage />} />
        <Route path={ROUTE_PATH.EDIT} element={<PostFormPage />} />
        <Route path={ROUTE_PATH.NOTFOUND} element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
