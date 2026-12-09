import { Route, Routes } from "react-router-dom"

import { AnalyticsPageViews } from "@/components/AnalyticsPageViews"
import { SplashGate } from "@/components/SplashGate"
import { ScrollToTop } from "@/components/ScrollToTop"
import SiteLayout from "@/components/SiteLayout"
import BlogPage from "@/pages/BlogPage"
import BlogPostPage from "@/pages/BlogPostPage"
import CommunityPage from "@/pages/CommunityPage"
import CookiePage from "@/pages/CookiePage"
import DeleteDataPage from "@/pages/DeleteDataPage"
import HomePage from "@/pages/HomePage"
import HealthDataPage from "@/pages/HealthDataPage"
import PrivacyPage from "@/pages/PrivacyPage"
import QuizPage from "@/pages/QuizPage"
import RefundPage from "@/pages/RefundPage"
import ShopPage from "@/pages/ShopPage"
import TermsPage from "@/pages/TermsPage"

export default function App() {
  return (
    <SplashGate>
      <ScrollToTop />
      <AnalyticsPageViews />
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/community" element={<CommunityPage />} />
          <Route path="/quiz" element={<QuizPage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/health-data" element={<HealthDataPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/cookies" element={<CookiePage />} />
          <Route path="/refunds" element={<RefundPage />} />
          <Route path="/delete-data" element={<DeleteDataPage />} />
        </Route>
      </Routes>
    </SplashGate>
  )
}
