import Square from "@/app/components/square";
import Card from "./components/card";
/*Criando primeiro componente*/
function Page(){
  return(
    <div>
      <h1 className="text-lg font-bold">Olá, mundo!</h1>
      <h3>Bem-vindo ao meu primeiro componente!</h3>
      <Square />
      <Card />
    </div>
  )
}

export default Page;