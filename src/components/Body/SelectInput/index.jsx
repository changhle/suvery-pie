import styled from 'styled-components';

function Item({ children, answer = [], setAnswer }) {
  return (
    <ItemWrapper>
      <label>
        <input
          type="checkbox"
          checked={answer.includes(children)}
          onChange={(e) => {
            if (e.target.checked) {
              setAnswer([...answer, children]);
            } else {
              setAnswer(answer.filter((item) => item !== children));
            }
          }}
        />
        <span />
        <div>{children}</div>
      </label>
    </ItemWrapper>
  );
}

function SelectInput({ options, answer, setAnswer }) {
  console.log(answer);
  return (
    <SelectInputWrapper>
      {options.items.map((item, index) => {
        return (
          <Item key={index} answer={answer} setAnswer={setAnswer}>
            {item}
          </Item>
        );
      })}
    </SelectInputWrapper>
  );
}

export default SelectInput;

const ItemWrapper = styled.div`
  input[type='checkbox'] {
    display: none;

    & ~ span {
      display: inline-block;
      width: 24px;
      height: 24px;
      border-radius: 100%;
      border: 3px solid #e2dfdf;
      box-sizing: border-box;
      vertical-align: middle;

      margin-right: 10px;
    }

    &:checked ~ span {
      border: 8px solid #6542f1;
    }

    & ~ div {
      display: inline-block;
      color: #121111;
      font-family: Roboto;
      font-size: 14px;
      line-height: 18px;
      letter-spacing: -0.14px;
      vertical-align: middle;
    }

    &:checked ~ div {
      font-weight: 700;
    }
`;

const SelectInputWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;
