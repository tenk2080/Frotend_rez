import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import styled from "@emotion/styled";

const Wrapper = styled.div`
  display: flex;
  height: 100vh;
  font-family: sans-serif;
  background-color: #f4f6f9;
`;

const Aside = styled.aside`
  width: 280px;
  background-color: #f8f9fa;
  border-right: 1px solid #dee2e6;
  padding: 20px;
  display: flex;
  flex-direction: column;

  h2 {
    margin: 0 0 25px 0;
    font-size: 18px;
    color: #343a40;
    text-align: center;
  }
`;

const Nav = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;


// Стили для формы входа
const LoginContainer = styled.section`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px;
  max-width: 420px;
  width: 100%;
`;

const Card = styled.div`
  background: #ffffff;
  padding: 32px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  width: 100%;
`;

const Title = styled.h1`
  margin: 0 0 24px 0;
  font-size: 24px;
  font-weight: 700;
  color: #1a1e23;
  text-align: center;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const Label = styled.label`
  font-size: 14px;
  color: #495057;
  font-weight: 500;
`;

const Input = styled.input`
  padding: 12px 16px;
  border: 1px solid #ced4da;
  border-radius: 8px;
  font-size: 15px;
  color: #212529;
  transition: border-color 0.2s, box-shadow 0.2s;

  &:focus {
    outline: none;
    border-color: rgb(14, 115, 246);
    box-shadow: 0 0 0 3px rgba(14, 115, 246, 0.15);
  }

  &::placeholder {
    color: #adb5bd;
  }
`;

const CheckboxWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
`;

const Checkbox = styled.input`
  cursor: pointer;
  accent-color: rgb(14, 115, 246);
`;

const SubmitButton = styled.button`
  margin-top: 8px;
  padding: 12px;
  background-color: rgb(14, 115, 246);
  color: #ffffff;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s, transform 0.1s;

  &:hover {
    background-color: rgb(10, 86, 184);
  }

  &:active {
    transform: scale(0.99);
  }
`;

//@ts-ignore
export function LoginPage() {
  const [loginUser, setLoginUser] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  //@ts-ignore
  const { login } = useContext(AuthContext);
  console.log(loginUser);
  console.log(rememberMe);
  //@ts-ignore
  function getUsername(e) {
    e.preventDefault();
    login(loginUser, rememberMe);
    setLoginUser('');
    setPassword('');
  }

  return (
    <Wrapper>

      <LoginContainer >
        <Card>
          <Title>Регистрация</Title>
          <Form onSubmit={getUsername}>
            <Label htmlFor="login">логин
              <Input value={loginUser}
                onChange={e => setLoginUser(e.target.value)}
                type="text"
                id="login">
              </Input>
            </Label>
            <Label htmlFor="password">пароль
              <Input value={password}
                onChange={e => setPassword(e.target.value)}
                type="text"
                id="password">
              </Input>
            </Label>
            <CheckboxWrapper>
              <Checkbox
                type="checkbox"
                id="rememberMe"
                checked={rememberMe}
                name="rememberMe"
                onChange={e => setRememberMe(e.target.checked)}>
              </Checkbox>
            </CheckboxWrapper>
            <Label htmlFor="rememberMe">запомнить меня</Label>
          </Form>
          <SubmitButton>вход</SubmitButton>
        </Card>
      </LoginContainer>
    </Wrapper>
  );
}