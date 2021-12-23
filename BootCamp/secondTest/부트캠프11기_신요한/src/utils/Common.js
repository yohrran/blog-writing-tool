const FIRST_INDEX = 0;

const climbOrderUserName = (user) => {
  user.sort((a, b) => {
    if (a[FIRST_INDEX].name > b[FIRST_INDEX].name) return 1;
    if (a[FIRST_INDEX].name < b[FIRST_INDEX].name) return -1;
    if (a[FIRST_INDEX].name === b[FIRST_INDEX].name) return 0;
    return null;
  });
};

const descendOrderUserName = (user) => {
  user.sort((a, b) => {
    if (a[FIRST_INDEX].name < b[FIRST_INDEX].name) return 1;
    if (a[FIRST_INDEX].name > b[FIRST_INDEX].name) return -1;
    if (a[FIRST_INDEX].name === b[FIRST_INDEX].name) return 0;
    return null;
  });
};

const climbOrderUserMessageTime = (time) => {
  time.sort((a, b) => {
    if (a[FIRST_INDEX].time < b[FIRST_INDEX].time) return 1;
    if (a[FIRST_INDEX].time > b[FIRST_INDEX].time) return -1;
    if (a[FIRST_INDEX].time === b[FIRST_INDEX].time) return 0;
    return null;
  });
}

const summarizeChattingMessage = (message) => {
  if (message.length > 30) {
    return message.slice(0, 30).concat("...");
  } else {
    return message;
  }
};

export { climbOrderUserName, descendOrderUserName, summarizeChattingMessage, climbOrderUserMessageTime };
