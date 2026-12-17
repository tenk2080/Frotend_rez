import { Link, useParams } from "react-router";
//@ts-ignore
export function  HeaderTitle({params}) {
   
   return (
    <section>
      <h2>
        <Link to="/tests">
        <ArrowBack/>{" "}
        </Link>
        Тестирование №{params.testsId}
        </h2>
    </section>
  );
}