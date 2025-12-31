import { BrowserRouter, Switch, Route } from "react-router-dom"
import Sidebar from "./components/Sidebar"
import Dashboard from "./pages/Dashboard"
import Computers from "./pages/Computers"
import Sessions from "./pages/Sessions"
import Settings from "./pages/Settings"

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen bg-gray-900 text-white">
        <Sidebar />

        <main className="flex-1 bg-gray-950 p-10">
          <Switch>
            <Route exact path="/" component={Dashboard} />
            <Route path="/computers" component={Computers} />
            <Route path="/sessions" component={Sessions} />
            <Route path="/settings" component={Settings} />
          </Switch>
        </main>
      </div>
    </BrowserRouter>
  )
}
