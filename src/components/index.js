import React, { useState } from "react";
import ReactDOM from "react-dom";
import {
  BrowserRouter as Router,
  Route,
  Switch,
  Redirect,
} from "react-router-dom";
import UploadDoc from "./UploadDoc";
import ShowDoc from "./ShowDoc";
import SetStamp from "./SetStamp";
import FaceRecognition from "./FaceRecognition";
import StampedDoc from "./StampedDoc";
import LoginForm from "./LoginForm";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false); // To track if user is logged in

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
  };

  return (
    <Router>
      <Switch>
        {/* Route for login */}
        <Route
          path="/login"
          render={() =>
            isAuthenticated ? (
              <Redirect to="/upload" />
            ) : (
              <LoginForm onLoginSuccess={handleLoginSuccess} />
            )
          }
        />

        {/* Protect the routes with authentication */}
        <PrivateRoute
          path="/upload"
          component={UploadDoc}
          isAuthenticated={isAuthenticated}
        />
        <PrivateRoute
          path="/show"
          component={ShowDoc}
          isAuthenticated={isAuthenticated}
        />
        <PrivateRoute
          path="/set-stamp"
          component={SetStamp}
          isAuthenticated={isAuthenticated}
        />
        <PrivateRoute
          path="/face-recognition"
          component={FaceRecognition}
          isAuthenticated={isAuthenticated}
        />
        <PrivateRoute
          path="/stamped-doc"
          component={StampedDoc}
          isAuthenticated={isAuthenticated}
        />

        {/* Default route redirects to login if not authenticated */}
        <Route path="/" exact render={() => <Redirect to="/login" />} />
      </Switch>
    </Router>
  );
}

// PrivateRoute component to protect routes
function PrivateRoute({ component: Component, isAuthenticated, ...rest }) {
  return (
    <Route
      {...rest}
      render={(props) =>
        isAuthenticated ? <Component {...props} /> : <Redirect to="/login" />
      }
    />
  );
}

ReactDOM.render(<App />, document.getElementById("root"));
