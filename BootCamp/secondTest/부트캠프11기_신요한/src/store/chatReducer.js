import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  "Idx": "",
  "allIds": [1, 2, 3],
  "byIds": {
    "1": {
      "id": "1",
      "name": "스폰지밥",
      "icons": "https://ww.namu.la/s/f6240787d1fe934702fb178ec37e8682113ff63683df754f994e2d857cd812b071c8677af6fe39dc9711b8e733b40b1a3d9d67c97c60a14f0863939d3f88c4b5266a553e1ce8a8798c0ac2b77a8a1f851772d6e5d13e10e525c024fcdbdbac219234034ba4e60f7948007dc73a80eea1",
      "chatList": [
        {
          "username": "스폰지밥",
          "chatting": "나는 일주일중에 월요일이 제일 좋아!! 왜냐하면 햄버거를 만드니까 에에~~~",
          "time": "2021-12-10-11:48"
        },
        {
          "username": "신요한",
          "chatting": "나는 코딩을 하는 날이야 나도 즐거워 스폰지밥~~~~~~",
          "time": "2021-12-10-11:58"
        },
      ]
    },
    "2": {
      "id": "2",
      "name": "뚱이",
      "icons": "https://pbs.twimg.com/media/EcjNlhXUMAMlUxy?format=png&name=small",
      "chatList": [
        {
          "username": "신요한",
          "chatting": "뚱이야 지금 뭐해????",
          "time": "2021-12-09-06:48"
        },
        {
          "username": "뚱이",
          "chatting": "나는 지금 스폰지밥을 만나러 가고 있어 아이스크림이랑 초콜릿을 들고 말이야!! 내가 제일 좋아하는 음식이지",
          "time": "2021-12-09-07:00"
        }
      ]
    },
    "3": {
      "id": "3",
      "name": "징징이",
      "icons": "https://mblogthumb-phinf.pstatic.net/20150403_112/jim1229_1428067550707onGfh_JPEG/omg.jpg?type=w2",
      "chatList": [
        {
          "username": "징징이",
          "chatting": "다 시끄럽다고 전해줄래??? 너무나 시끄럽군",
          "time": "2021-12-05-22:00"
        },
        {
          "username": "신요한",
          "chatting": "알았어 징징아 다 조용히 시킬게 잘자",
          "time": "2021-12-05-23:00"
        },
      ]
    }
  }
}

export const chatReducer = createSlice({
  name: "chatting",
  initialState,
  reducers: {
    addChatting: (state, action) => {
      const {id, name, time, chatting} = action.payload;
      return {
        ...state,
        byIds: {
          ...state.byIds,
          [id]: {
            ...state.byIds[id],
            chatList: [
              ...state.byIds[id].chatList,
              {
                username: name,
                chatting,
                time,
              }
            ]
          }
        }
      }
    },
    findIdx: (state, action) => {
      state.Idx = action.payload;
    }
  }
});

export const { addChatting, findIdx } = chatReducer.actions;
export default chatReducer.reducer;
