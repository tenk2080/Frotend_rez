import styled from "@emotion/styled";
import { Link } from "react-router";
import { NextIcon } from "../icons/NextIcon";
import { useState } from "react";
import type {  TestType } from "../types/testsType";
import { tests as dataTests } from "../data/tests";

 const StyledNavLink = styled(Link)`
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


export function TestsPage() {
  const [tests,setTests] = useState<TestType[]>(dataTests);
  return (
    <section>
      <h2>Доступные тесты</h2>
         <NextIcon/>
      <ul>
        {tests.map(t=>(
          <StyledNavLink to={`/tests/${t.id}`}>{t.title}</StyledNavLink>
        ))}
      </ul>
    </section>
  );
}