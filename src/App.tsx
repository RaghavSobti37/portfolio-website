import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Index from "./pages/Index";
import Coding from "./pages/Coding";
import Work from "./pages/Work";
import CodingWork from "./pages/CodingWork";
import SpotifyCallback from "./pages/SpotifyCallback";
import NotFound from "./pages/NotFound";
import { NowPlayingDisc } from "@/components/NowPlayingDisc";
import { ScrollToTop } from "@/components/ScrollToTop";
import { ClarityRouteTracker } from "@/components/ClarityRouteTracker";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const queryClient = new QueryClient();

/** The floating Spotify disc stays on the code pages; the studio pages keep a clean frame. */
const STUDIO = ["/", "/work", "/projects", "/gallery"];
const Disc = () => (STUDIO.includes(useLocation().pathname) ? null : <NowPlayingDisc />);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <ClarityRouteTracker />
        <Disc />
        <WhatsAppButton />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/coding" element={<Coding />} />
          <Route path="/work" element={<Work />} />
          <Route path="/projects" element={<Work defaultTab="films" />} />
          <Route path="/gallery" element={<Work defaultTab="photos" />} />
          <Route path="/dev" element={<Coding />} />
          <Route path="/coding/work" element={<CodingWork />} />
          <Route path="/dev/work" element={<CodingWork />} />
          <Route path="/callback" element={<SpotifyCallback />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
