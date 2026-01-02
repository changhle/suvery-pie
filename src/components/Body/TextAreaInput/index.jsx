import styled from 'styled-components';

function TextAreaInput({ options, answer, setAnswer }) {
  return (
    <Input
      type="text"
      placeholder={options.placeholder}
      value={answer}
      onChange={(e) => {
        setAnswer(e.target.value);
      }}
    />
  );
}

export default TextAreaInput;

const Input = styled.textarea`
  border-radius: 5px;
  border: 1px solid #e0e0e0;
  padding: 12px 18px;

  font-family: Roboto;
  font-size: 18px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  height: 196px;
  resize: none;
`;
