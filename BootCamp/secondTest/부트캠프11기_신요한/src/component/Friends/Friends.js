import React, { Fragment, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useHistory } from "react-router-dom";
import { nanoid } from "nanoid";

import MoveButton from "../Button/MoveButton";
import { findIdx } from "../../store/chatReducer";
import { climbOrderUserName, descendOrderUserName } from "../../utils/Common";

export default function Friends() {
  const [isStringUp, setIsStringUp] = useState(true);
  const history = useHistory();
  const dispatch = useDispatch();
  const USER_LIST = useSelector(state => state.chatReducer);
  const USER_INDEX = USER_LIST.allIds;
  const USER_DATA_BASE = USER_LIST.byIds;
  const FIRST_INDEX = 0;

  let userListArray = [];

  for (let i = 0; i < USER_INDEX.length; i++) {
    userListArray[i] = [{
      name: USER_DATA_BASE[USER_INDEX[i]].name,
      icons: USER_DATA_BASE[USER_INDEX[i]].icons,
      id: USER_DATA_BASE[USER_INDEX[i]].id
    }];
  }

  isStringUp ? climbOrderUserName(userListArray) : descendOrderUserName(userListArray);

  const lineUpNameHandler = () => {
    setIsStringUp((prev) => !prev);
  };

  const showRecentMessageHandler = () => {
    history.push("/chatList");
  };

  const viewFriendMassageHandler = (e) => {
    dispatch(findIdx(e.target.id));
    history.push("/chatPage");
  }

  return (
    <Fragment>
      <MoveButton address="findFriends" text="검색하기"/>
      <button type="submit" onClick={showRecentMessageHandler}>채팅목록</button>
      <button type="submit" onClick={lineUpNameHandler}>이름 순 정렬</button>
      {userListArray.map((user) => {
        const KEY_ID = nanoid();

        return <div key={KEY_ID}>
          <img src={user[FIRST_INDEX].icons} alt="Profile" width="50px"/>
          <div>{user[FIRST_INDEX].name}</div>
          <button id={user[FIRST_INDEX].id} onClick={viewFriendMassageHandler}>대화하기</button>
        </div>
      })}
    </Fragment>
  );
}
