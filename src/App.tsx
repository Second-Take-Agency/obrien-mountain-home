import React, { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import ScrollToTop from "./components/ScrollToTop";
import BackToTopButton from "./components/BackToTopButton";
import PageTransition from "./components/PageTransition";

// ── Route-level code splitting ──────────────────────────────────────────────
// Each page is a separate chunk that only downloads when the route is visited.
// This significantly reduces the initial JS bundle the browser must parse on load,
// improving First Contentful Paint (FCP) and PageSpeed scores.
// NOTE: No custom manualChunks in vite.config.ts — Vite handles chunk ordering automatically.
const Index = lazy(() => import("./pages/Index"));
const About = lazy(() => import("./pages/About"));
const BlogHub = lazy(() => import("./pages/BlogHub"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const Portfolio = lazy(() => import("./pages/Portfolio"));
const PortfolioProject = lazy(() => import("./pages/PortfolioProject"));
const ServicesHub = lazy(() => import("./pages/services/ServicesHub"));
const FireHardening = lazy(() => import("./pages/services/FireHardening"));
const CustomDecks = lazy(() => import("./pages/services/CustomDecks"));
const ResidentialSiding = lazy(() => import("./pages/services/ResidentialSiding"));
const CommercialSiding = lazy(() => import("./pages/services/CommercialSiding"));
const FireHardeningChecklist = lazy(() => import("./pages/FireHardeningChecklist"));
const LocationPage = lazy(() => import("./pages/LocationPage"));
const LocationsHub = lazy(() => import("./pages/Locations"));
const Contact = lazy(() => import("./pages/Contact"));
const Resources = lazy(() => import("./pages/Resources"));
const ReddingDeckPermitGuide = lazy(() => import("./pages/ReddingDeckPermitGuide"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const Terms = lazy(() => import("./pages/Terms"));
const NotFound = lazy(() => import("./pages/NotFound"));

// Not lazy: it must be able to catch a failed lazy import.
import ChunkErrorBoundary from "./components/ChunkErrorBoundary";

const queryClient = new QueryClient();

// Minimal fallback — white screen while route chunk downloads (typically <200ms on fast connection)
const PageFallback = () => <div className="min-h-screen bg-white" />;

// Everything inside the router. Shared by the browser entry (BrowserRouter)
// and the build-time prerender (StaticRouter in src/entry-server.tsx).
export const AppRoutes = () => (
  <>
    <ScrollToTop />
    <PageTransition>
      <ChunkErrorBoundary>
        <Suspense fallback={<PageFallback />}>
          <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/about" element={<About />} />
                <Route path="/blog" element={<BlogHub />} />
                <Route path="/blog/:slug" element={<BlogPost />} />
                <Route path="/portfolio" element={<Portfolio />} />
                <Route path="/portfolio/:slug" element={<PortfolioProject />} />

                {/* Services */}
                <Route path="/services" element={<ServicesHub />} />
                <Route path="/services/fire-hardening" element={<FireHardening />} />
                <Route path="/services/decking" element={<CustomDecks />} />
                <Route path="/services/residential-siding" element={<ResidentialSiding />} />
                <Route path="/services/commercial-siding" element={<CommercialSiding />} />
                {/* Kept as a fallback only. In production vercel.json 301s
                    /commercial to /services/commercial-siding before the app
                    loads, but vite dev/preview do not read vercel.json, so this
                    keeps the old path working locally. */}
                <Route path="/commercial" element={<CommercialSiding />} />
                <Route path="/fire-hardening-checklist" element={<FireHardeningChecklist />} />

                {/* Locations */}
                <Route path="/locations" element={<LocationsHub />} />
                <Route path="/locations/:slug" element={<LocationPage />} />

                {/* Support */}
                <Route path="/contact" element={<Contact />} />
                <Route path="/resources" element={<Resources />} />
                <Route path="/redding-deck-permit-guide" element={<ReddingDeckPermitGuide />} />
                <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                <Route path="/terms" element={<Terms />} />
                {/* Catch-all */}
                <Route path="*" element={<NotFound />} />
              </Routes>
        </Suspense>
      </ChunkErrorBoundary>
    </PageTransition>
    <BackToTopButton />
  </>
);

export const AppProviders = ({ children, helmetContext }: { children: React.ReactNode; helmetContext?: Record<string, unknown> }) => (
  <HelmetProvider context={helmetContext}>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster position="top-center" />
        {children}
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

const App = () => (
  <AppProviders>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </AppProviders>
);

export default App;
