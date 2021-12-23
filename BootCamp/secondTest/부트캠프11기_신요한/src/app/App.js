import { Redirect, Route, Switch } from "react-router-dom";
import Friends from "../component/Friends/Friends";
import ChattingList from "../component/ChattingList/ChattingList";
import ChattingPage from "../component/ChattingPage/ChattingPage";
import FindFriends from "../component/Friends/FindFriends";

function App() {
  return (
    <Switch>
      <Redirect exact from="/" to="/friends"/>
      <Route path="/friends" exact>
        <Friends/>
      </Route>
      <Route path="/chatList" exact>
        <ChattingList/>
      </Route>
      <Route path="/chatPage" exact>
        <ChattingPage/>
      </Route>
      <Route path="/findFriends" exact>
        <FindFriends/>
      </Route>
    </Switch>
  );
}

export default App;
