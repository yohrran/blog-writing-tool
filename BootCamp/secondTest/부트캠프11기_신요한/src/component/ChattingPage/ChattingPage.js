import { Fragment, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { nanoid } from "nanoid";

import { addChatting } from "../../store/chatReducer";
import MoveButton from "../Button/MoveButton";

export default function ChattingPage() {
  const dispatch = useDispatch();
  const [inputValue, setInputValue] = useState("");
  const selector = useSelector(state => state.chatReducer);
  const MESSAGE_DATA = selector.byIds;
  const MESSAGE_INDEX = selector.allIds;
  const FIND_INDEX = Number(selector.Idx);
  const NAME = "신요한";

  const date = new Date();
  const year = date.getFullYear();
  const month = (date.getMonth() + 1);
  const dayDate = date.getDate();
  const hour = date.getHours();
  const minutes = date.getMinutes();
  const TIMES = `${year}-${month < 10 ? `0${month}` : month}-${dayDate < 10 ? `0${dayDate}` : dayDate}-${hour < 10 ? `0${hour}` : hour}:${minutes < 10 ? `0${minutes}` : minutes}`;

  let chatMessageList = [];

  const addChatListHandler = () => {
    dispatch(addChatting({
      id: FIND_INDEX,
      name: NAME,
      time: TIMES,
      chatting: inputValue,
    }));

    setInputValue("");
  };

  const addChattingMessage = (e) => {
    setInputValue(e.target.value);
  };

  const sendMessageHandler = (e) => {
    if (e.key === "Enter") addChatListHandler();
  };

  const findFriendMessage = () => {
    for (let i = 0; i < MESSAGE_INDEX.length; i++) {
      if (MESSAGE_INDEX[i] === FIND_INDEX) {
        MESSAGE_DATA[MESSAGE_INDEX[i]].chatList.map((el) => chatMessageList.push(el));
      }
    }
  };

  findFriendMessage();

  return (
    <Fragment>
      <MoveButton address="/friends" text="친구 목록 페이지"/>
      {chatMessageList.map((el) => {
        const ID = nanoid();

        return <div key={ID}>
          <div>{el.username}</div>
          <p>{el.chatting}</p>
          <p>{el.time}</p>
        </div>
      })}
      <input onChange={addChattingMessage} onKeyPress={sendMessageHandler} value={inputValue}></input>
    </Fragment>
  );
}
