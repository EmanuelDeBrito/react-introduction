import { Card } from "@/components/card"

const Page = () => {
    return(
        <div className="flex-1 flex flex-col justify-center items-center">
            <h1 className="text-4xl font-bold">Olá Mundo</h1>
            <h2 className="text-sm">Criando meu primeiro componente</h2>

            <Card>
                <h1 className="text-2xl font-bold text-center italic">Children</h1>
            </Card>
        </div>
    )
}

export default Page