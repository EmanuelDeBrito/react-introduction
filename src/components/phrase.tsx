type Props = {
    phrase: string,
    author?: string
}

export const Phrase = ({ phrase, author }: Props) => {
    return(
        <div className="w-96 p-3 mt-3 border-2 border-red-600">
            <h1 className="text-2xl font-bold text-center italic">"{phrase}"</h1>
            <h3 className="mt-1 text-sm text-right">- {author ?? "Autor Desconhecido"}</h3>
        </div>
    )
}