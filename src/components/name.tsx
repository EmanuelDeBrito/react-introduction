type Props = {
    name: string,
    age?: number
}

export const Name = ({ name, age = 18 }: Props) => {
    return(
        <h3>Meu nome é {name} - Idade {age}</h3>
    )
}