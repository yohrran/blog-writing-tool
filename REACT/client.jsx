const React = require('react');
const ReactDom = require('react-dom');

const WordRelay = require('./WordRelay'); //외부파일 WordRelay를 불러온다.

ReactDom.render(<WordRelay />, document.querySelector('#root'));