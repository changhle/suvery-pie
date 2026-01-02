import SelectInput from './SelectInput';
import TextAreaInput from './TextAreaInput';
import TextInput from './TextInput';
import styled from 'styled-components';

function Body({ type, options, answer, setAnswer }) {
  let InputComponent = null;

  if (type === 'select') {
    InputComponent = SelectInput;
  } else if (type === 'text') {
    InputComponent = TextInput;
  } else if (type === 'textarea') {
    InputComponent = TextAreaInput;
  }
  return (
    <BodyWrapper>
      <InputComponent options={options} answer={answer} setAnswer={setAnswer} />
    </BodyWrapper>
  );
}

const BodyWrapper = styled.div`
  margin-left: 37px;
  flex: 1;
`;

export default Body;
