import { people } from "@/data/people"

const Page = () => {
    const teachers = people.filter(person => person.role === 'Professora')

    return(
        <div className="flex-1 flex flex-col justify-center items-center">
            <h1 className="text-4xl font-bold">Olá Mundo</h1>
            <h2 className="text-sm">Criando meu primeiro componente</h2>

            {teachers.length > 0 &&
                <ul>
                    {teachers.map(person => (
                        <li key={person.id}>{person.name} - {person.role}</li>
                    ))}
                </ul>
            }
        </div>
    )
}

export default Page