import { useHistory } from "react-router-dom";
import PropTypes from "prop-types";

export default function MoveButton({address, text, value}) {
  const history = useHistory();

  const gotoHistoryHandler = () => {
    history.push(address);
  };

  return (
    <button type="submit" value={value} onClick={gotoHistoryHandler}>{text}</button>
  );
}

MoveButton.prototype = {
  address: PropTypes.string,
  text: PropTypes.string,
};
