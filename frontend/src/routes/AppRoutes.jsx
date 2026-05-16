import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { useDispatch } from "react-redux";
import { fetchMe } from "../features/auth/authSlice.js";
import { AppLayout } from "../layouts/AppLayout.jsx";
import { Loader } from "../components/ui/Loader.jsx";
import { ProtectedRoute } from "./ProtectedRoute.jsx";

const LandingPage = lazy(() => import("../pages/LandingPage.jsx"));
const LoginPage = lazy(() => import("../pages/LoginPage.jsx"));
const SignupPage = lazy(() => import("../pages/SignupPage.jsx"));
const DashboardPage = lazy(() => import("../pages/DashboardPage.jsx"));
const WorkspacePage = lazy(() => import("../pages/WorkspacePage.jsx"));
const ArchivePage = lazy(() => import("../pages/ArchivePage.jsx"));
const ProfilePage = lazy(() => import("../pages/ProfilePage.jsx"));
const SharedNotePage = lazy(() => import("../pages/SharedNotePage.jsx"));
const NotFoundPage = lazy(() => import("../pages/NotFoundPage.jsx"));

export const AppRoutes = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    if (localStorage.getItem("peblo_token")) dispatch(fetchMe());
  }, [dispatch]);

  return (
    <BrowserRouter>
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route element={<AppLayout />}>
            <Route index element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/share/:shareId" element={<SharedNotePage />} />
            <Route element={<ProtectedRoute />}>
              <Route path="/app" element={<DashboardPage />} />
              <Route path="/app/workspace" element={<WorkspacePage />} />
              <Route path="/app/archive" element={<ArchivePage />} />
              <Route path="/app/profile" element={<ProfilePage />} />
            </Route>
            <Route path="/dashboard" element={<Navigate to="/app" replace />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};
