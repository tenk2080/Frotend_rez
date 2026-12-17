import type { TestType } from "../types/testsType";

export const tests:TestType[] = [
     {
        id:1,
        title:"тест на знание с#",
        description:"описание длинное",
        dayDeadline:"Tue Dec 15 2026 16:35:03 GMT+0300 (Москва, стандартное время)",
        timeDeadline:600,
        status:"retry",
        score:9,
        maxScore:10,
        direction:"Backend",
        course:2,
        typeTest:"Проверка знаниий",
        project:"Код"
     },
     {
        id:2,
        title:"тест на знание сss",
        description:"описание длинное",
        timeDeadline:600,
        dayDeadline:"Tue Dec 15 2026 16:35:03 GMT+0300 (Москва, стандартное время)",
        status:"retry",
        score:9,
        maxScore:10,
        direction:"Frontend",
        course:2,
        typeTest:"Проверка знаниий",
        project:"Код"
     }
  ];