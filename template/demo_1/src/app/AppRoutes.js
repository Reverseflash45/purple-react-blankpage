import React, { Component } from "react";
import { Switch, Route, Redirect } from "react-router-dom";
import BlankPage from "./general-pages/BlankPage";

class AppRoutes extends Component {
  render() {
    return (
      <Switch>
        <Route
          exact
          path="/general-pages/blank-page"
          component={BlankPage}
        />
        <Redirect to="/general-pages/blank-page" />
      </Switch>
    );
  }
}

export default AppRoutes;
