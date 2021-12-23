import { Fragment } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useHistory } from "react-router-dom";
import { nanoid } from "nanoid";

import MoveButton from "../Button/MoveButton";
import { findIdx } from "../../store/chatReducer";
import { climbOrderUserMessageTime, summarizeChattingMessage } from "../../utils/Common";

export default function ChattingList() {
  const dispatch = useDispatch();
  const history = useHistory();
  const LastMessageData = useSelector(state => state.chatReducer);
  const LAST_MESSAGE_INDEX = LastMessageData.allIds;
  const LAST_MESSAGE = LastMessageData.byIds;
  const LAST_INDEX = 1;
  const FIRST_INDEX = 0;

  let lastMessageArray = [];

  for (let i = 0; i < LAST_MESSAGE_INDEX.length; i++) {
    let massageList = LAST_MESSAGE[LAST_MESSAGE_INDEX[i]];

    lastMessageArray[i] = [{
      time: massageList.chatList[massageList.chatList.length - LAST_INDEX].time,
      message: massageList.chatList[massageList.chatList.length - LAST_INDEX].chatting,
      username: massageList.chatList[massageList.chatList.length - LAST_INDEX].username,
      name: massageList.name,
      icons: massageList.icons,
      id: massageList.id,
    }];
  }

  const goToFriendsMessageHandler = (e) => {
    dispatch(findIdx(e.target.id));
    history.push("/chatPage");
  };

  climbOrderUserMessageTime(lastMessageArray);

  return (
    <Fragment>
      <MoveButton address="/friends" text="친구목록"/>
      {lastMessageArray.map((list) => {
        const KEY_ID = nanoid();
        const USER_ID = list[FIRST_INDEX].id;

        return <div key={KEY_ID} id={USER_ID} onClick={goToFriendsMessageHandler}>
          <img src={list[FIRST_INDEX].icons} alt="Profile" width="50px" id={USER_ID}/>
          <div id={USER_ID}>{list[FIRST_INDEX].name}</div>
          <div id={USER_ID}>{list[FIRST_INDEX].time}</div>
          <div id={USER_ID}>{summarizeChattingMessage(list[FIRST_INDEX].message)}</div>
        </div>
      })}
    </Fragment>
  );
}
