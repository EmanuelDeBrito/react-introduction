import { ReactNode } from "react"

type Props = {
    children: ReactNode
}

export const Card = ({ children }: Props) => {
    return(
        <div className="w-96 p-3 mt-3 border-2 border-red-600">
            {children}
        </div>
    )
}