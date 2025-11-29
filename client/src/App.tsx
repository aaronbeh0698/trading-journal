import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import NotFound from "@/pages/not-found";
import TradingRecordsPage from "@/pages/TradingRecordsPage";
import CalendarPage from "@/pages/CalendarPage";
import GalleryPage from "@/pages/GalleryPage";
import ReflectionPage from "@/pages/ReflectionPage";
import StrategyPage from "@/pages/StrategyPage";
import IndicatorsPage from "@/pages/IndicatorsPage";

function Router() {
  return (
    <Switch>
      <Route path="/" component={TradingRecordsPage} />
      <Route path="/calendar" component={CalendarPage} />
      <Route path="/gallery" component={GalleryPage} />
      <Route path="/reflection" component={ReflectionPage} />
      <Route path="/strategy" component={StrategyPage} />
      <Route path="/indicators" component={IndicatorsPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <SidebarProvider style={style as React.CSSProperties}>
          <div className="flex h-screen w-full">
            <AppSidebar />
            <div className="flex flex-1 flex-col overflow-hidden">
              <header className="flex h-12 shrink-0 items-center gap-2 border-b px-4">
                <SidebarTrigger data-testid="button-sidebar-toggle" />
              </header>
              <main className="flex-1 overflow-auto">
                <Router />
              </main>
            </div>
          </div>
        </SidebarProvider>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
