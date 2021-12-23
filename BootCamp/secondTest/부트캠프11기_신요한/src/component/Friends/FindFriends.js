import React,{ Fragment, useState } from "react";
import { useSelector } from "react-redux";
import MoveButton from "../Button/MoveButton";

export default function FindFriends() {
  const [userName, setUserName] = useState("");
  const USER_NAME_DATA_BASE = useSelector(state => state.chatReducer);
  const USER_NAME_INDEX = USER_NAME_DATA_BASE.allIds;
  const USER_NAME_VALUE = USER_NAME_DATA_BASE.byIds;

  const findFriendsName = (spelling) => {
    for (let i = 0; i < USER_NAME_INDEX.length; i++) {
      if (USER_NAME_VALUE[USER_NAME_INDEX[i]].name.includes(spelling) && spelling) {
        return (
        <div>
          <img src={USER_NAME_VALUE[USER_NAME_INDEX[i]].icons} alt="Profile" width="50px"/>
          <div>{USER_NAME_VALUE[USER_NAME_INDEX[i]].name}</div>
        </div>);
      }
    }
  };

  const getFriendsNameHandler = (e) => {
    setUserName(e.target.value);
  };

  return (
    <Fragment>
      <input type="text" placeholder="친구찾기" onChange={getFriendsNameHandler}/>
      <MoveButton address="/friends" text="취소"/>
      {findFriendsName(userName)}
    </Fragment>
  );
}
