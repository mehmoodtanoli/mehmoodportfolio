import { BrowserRouter, Routes, Route } from "react-router-dom";
import { StaticRouter } from "react-router-dom/server";
import Index from "./pages/Index";
import WorkCaseStudy from "./pages/WorkCaseStudy";
import NotFound from "./pages/NotFound";

const RoutesContent = () => (
  <Routes>
    <Route path="/" element={<Index />} />
    <Route path="/work/:slug" element={<WorkCaseStudy />} />
    <Route path="*" element={<NotFound />} />
  </Routes>
);

const App = ({ location = "/" }: { location?: string }) =>
  typeof window === "undefined" ? (
    <StaticRouter location={location}>
      <RoutesContent />
    </StaticRouter>
  ) : (
    <BrowserRouter>
      <RoutesContent />
    </BrowserRouter>
  );

export default App;
