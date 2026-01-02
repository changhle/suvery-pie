import { Routes, Route } from 'react-router';
import Survey from './pages/Survey';
import Completion from './pages/Completion';
import styled from 'styled-components';

function App() {
  return (
    <AppWrapper>
      <Box>
        <Routes>
          <Route path="/survey/:id" element={<Survey />}>
            <Route path=":step" element={<Survey />} />
          </Route>
          <Route path="/completion" element={<Completion />} />
        </Routes>
      </Box>
    </AppWrapper>
  );
}

const Box = styled.div`
  width: 900px;
  min-height: 500px;
  border-radius: 16px;
  background: #fff;
  box-shadow: 0 2px 10px 0 rgba(0, 0, 0, 0.07);
  padding: 60px;
  display: flex;
`;

const AppWrapper = styled.div`
  display: flex;
  height: 100vh;
  justify-content: center;
  align-items: center;
  background: #f5f6f6;
`;

export default App;
