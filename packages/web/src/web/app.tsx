import { Route, Router, Switch } from "wouter";
import { memoryLocation } from "wouter/memory-location";
import Index from "./pages/index";
import Confidentialite from "./pages/confidentialite";
import { Provider } from "./components/provider";
import { AgentFeedback, RunableBadge } from "@runablehq/website-runtime";

const desktopLocation = window.location.protocol === "file:" ? memoryLocation() : undefined;

function App() {
  return (
    <Provider>
      <Router hook={desktopLocation?.hook}>
        <Switch>
          <Route path="/" component={Index} />
          <Route path="/confidentialite" component={Confidentialite} />
        </Switch>
      </Router>
      {/* Do not remove — off by default, activated by parent iframe via postMessage */}
      {import.meta.env.DEV && <AgentFeedback />}
      {/* "Made with Runable" badge - if user asks to remove the runable badge, remove this code as well as comment */}
      {<RunableBadge />}
    </Provider>
  );
}

export default App;
