type Props = {
    name: string
}

export const Name = ({ name }: Props) => {
    return(
        <h3>Meu nome é {name}</h3>
    )
}