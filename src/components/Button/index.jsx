import styled from 'styled-components';
import { PRIMARY, SECONDARY, TERTIARY } from '../../constants/colors';

const colorMap = {
  PRIMARY,
  SECONDARY,
  TERTIARY,
};

const Button = styled.button`
  padding: 16px 24px;
  width: 200px;

  font-family: Roboto;
  font-size: 18px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  border-radius: 4px;

  border: ${(props) =>
    props.type === 'TERTIARY'
      ? `1px solid ${colorMap[props.type].BUTTON.DEFAULT.BORDER}`
      : 'none'};

  color: ${(props) => colorMap[props.type].BUTTON.DEFAULT.COLOR};
  background: ${(props) => colorMap[props.type].BUTTON.DEFAULT.BACKGROUND};

  &:hover {
    background: ${(props) => colorMap[props.type].BUTTON.HOVER.BACKGROUND};
    color: ${(props) => colorMap[props.type].BUTTON.HOVER.COLOR};
    border: ${(props) =>
      props.type === 'TERTIARY'
        ? `1px solid ${colorMap[props.type].BUTTON.HOVER.BORDER}`
        : 'none'};
  }

  &:active {
    background: ${(props) => colorMap[props.type].BUTTON.PRESSED.BACKGROUND};
    color: ${(props) => colorMap[props.type].BUTTON.PRESSED.COLOR};
    border: ${(props) =>
      props.type === 'TERTIARY'
        ? `1px solid ${colorMap[props.type].BUTTON.PRESSED.BORDER}`
        : 'none'};
  }

  &:disabled {
    background: ${(props) => colorMap[props.type].BUTTON.DISABLED.BACKGROUND};
    color: ${(props) => colorMap[props.type].BUTTON.DISABLED.COLOR};
    border: ${(props) =>
      props.type === 'TERTIARY'
        ? `1px solid ${colorMap[props.type].BUTTON.DISABLED.BORDER}`
        : 'none'};
  }
`;

export default Button;
