import { useState } from 'react';
import ProgressIndicator from '../components/ProgressIndicatior';
import QuestionBox from '../components/QuestionBox';
import { useParams } from 'react-router';
import styled from 'styled-components';

function Survey() {
  const questions = [
    {
      title: '질문 1 제목',
      desc: '질문 1 설명',
      type: 'text',
      options: {
        placeholder: 'placeholder입니다',
      },
    },
    {
      title: '질문 2 제목',
      desc: '질문 2 설명',
      type: 'textarea',
      options: {
        placeholder: 'placeholder입니다',
      },
    },
    {
      title: '질문 3 제목',
      desc: '질문 3 설명',
      type: 'select',
      options: {
        items: ['답변 1', '답변 2', '답변 3', '답변 4', '답변 5'],
      },
    },
  ];

  const [answers, setAnswers] = useState([]);

  const step = parseInt(useParams().step);

  return (
    <SurveyWrapper>
      <ProgressIndicator />
      <QuestionBox
        question={questions[step]}
        questionLength={questions.length}
        step={step}
        answer={answers[step]}
        setAnswer={(newAnswer) => {
          setAnswers((answers) => {
            const newAnswers = [...answers];
            newAnswers[step] = newAnswer;
            return newAnswers;
          });
        }}
      />
    </SurveyWrapper>
  );
}

const SurveyWrapper = styled.div`
  width: 100%;
  height: 100%;
`;

export default Survey;
