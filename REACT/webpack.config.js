const path = require("path"); //node를 가져오고 path를 설정  한다.

module.exports = {
  name: "word-relay-setting",
  mode: "development", //실서비스: production
  devtool: "eval",
  resolve: {
    extensions: ["js", "jsx"],
  },
  entry: {
    app: ["./client"],
  }, //입력
  output: {
    path: path.join(__dirname, "dist"), //현재 폴더 안에 있는 dist를 넣어준다.
    filename: "app.js",
  }, //출력
};
