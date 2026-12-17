import {  useNavigate, useParams } from "react-router";
import { HeaderTitle } from "../components/HeaderTitle";

export function TestPage() {
  const params = useParams();
  const navigate = useNavigate();

  function handelFinishTest(){
    navigate ("/result",{replace:true});
  }
  return (
    <section> 
      <HeaderTitle params={params}/>
      <p>Описание тестирования длнный текст</p>

      <button onClick={handelFinishTest}>Завершить тестирование</button>
    </section>
  );
}