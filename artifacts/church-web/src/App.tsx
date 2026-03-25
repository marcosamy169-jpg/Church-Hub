import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AdminProvider } from "./contexts/AdminContext";
import { Layout } from "./components/Layout";

import Home from "./pages/Home";
import Livestream from "./pages/Livestream";
import Media from "./pages/Media";
import Readings from "./pages/Readings";
import Synaxarium from "./pages/Synaxarium";
import Library from "./pages/Library";
import Events from "./pages/Events";
import NotFound from "./pages/not-found";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000,
    },
  },
});

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/livestream" component={Livestream} />
        <Route path="/media" component={Media} />
        <Route path="/readings" component={Readings} />
        <Route path="/synaxarium" component={Synaxarium} />
        <Route path="/library" component={Library} />
        <Route path="/events" component={Events} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AdminProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
      </AdminProvider>
    </QueryClientProvider>
  );
}

export default App;
