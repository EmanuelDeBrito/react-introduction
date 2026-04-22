const getWeekday = () => {
    return new Intl.DateTimeFormat('pt-BR', { weekday: 'long' }).format(new Date())
}

export const Person = () => {
    const name: string = "Invencível"
    const photo: string = "https://s2-techtudo.glbimg.com/RXKwphwEN6dNXRX0z5kpmFEXc_I=/0x0:1284x720/888x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_08fbf48bc0524877943fe86e43087e7a/internal_photos/bs/2023/T/b/ROz6eEQq6nGnHDnEYRNw/invincible-melhor-serie-2021-q4vz.jpg"

    return(
        <>
            <h1>{name} - {getWeekday()}</h1>
            <img
                className="w-70 h-50 rounded"
                src={photo}
                alt={name}
            />
        </>
    )
}