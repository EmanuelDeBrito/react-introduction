import { Person } from "@/components/person"

const Page = () => {
    return(
        <div className="flex-1 flex flex-col justify-center items-center">
            <h1 className="text-4xl font-bold">Olá Mundo</h1>
            <h2 className="text-sm">Criando meu primeiro componente</h2>

            <Person />
        </div>
    )
}

export default Page