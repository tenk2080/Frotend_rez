import { NavLink, Outlet } from "react-router";
import styled from "@emotion/styled";
import { TestIcon } from "../icons/TestIcon";
import { MainIcon } from "../icons/MainIcon";
import { StatisticIcon } from "../icons/StatisticIcon";
import { ProfileIcon } from "../icons/ProfileIcon";

const Wrapper = styled.div`
  display: flex;
  height: 100vh;
  font-family: sans-serif;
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

const StyledNavLink = styled(NavLink)`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px;
  color: #495057;
  text-decoration: none;
  border-radius: 10px;
  transition: all 0.2s ease 0s;

  /* активная ссылка — голубая */
  &.active {
    color: rgb(14, 115, 246);
    background-color: rgb(232, 245, 255);
    font-weight: 600;
  }

  /* наведение */
  &:hover {
    color: #59a1ff;
    background-color: #f5fbffe0;
  }
`;
 

export function AppLayout() {
  return (
    <Wrapper>
      <Aside>
        <MainIcon />
        <Nav>
          <StyledNavLink to="/tests">
            
              <TestIcon />
             
            Тестирование
          </StyledNavLink>

          <StyledNavLink to="/statistic">
            <StatisticIcon />
            Статистика
          </StyledNavLink>

          <StyledNavLink to="/profile">
            <ProfileIcon />
            Профиль
          </StyledNavLink>
        </Nav>
      </Aside>
      <main>
        <Outlet />
      </main>
    </Wrapper>
  );
}
