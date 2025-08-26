import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/home";
import Equipment from "@/pages/equipment";
import SkidSteers from "@/pages/skid-steers";
import Backhoes from "@/pages/backhoes";
import Contact from "@/pages/contact";
import About from "@/pages/about";
import NotFound from "@/pages/not-found";
import SSL1850 from "@/pages/product/ssl-1850";
import SSL3500 from "@/pages/product/ssl-3500";
import SSL2800 from "@/pages/product/ssl-2800";
import BHL4200 from "@/pages/product/bhl-4200";
import BHL3200 from "@/pages/product/bhl-3200";
import BHL5500 from "@/pages/product/bhl-5500";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/equipment" component={Equipment} />
      <Route path="/skid-steers" component={SkidSteers} />
      <Route path="/backhoes" component={Backhoes} />
      <Route path="/contact" component={Contact} />
      <Route path="/about" component={About} />
      <Route path="/product/ssl-1850" component={SSL1850} />
      <Route path="/product/ssl-3500" component={SSL3500} />
      <Route path="/product/ssl-2800" component={SSL2800} />
      <Route path="/product/bhl-4200" component={BHL4200} />
      <Route path="/product/bhl-3200" component={BHL3200} />
      <Route path="/product/bhl-5500" component={BHL5500} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
