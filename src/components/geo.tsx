import { Square } from "./square"
import { Circle } from "./circle"

export const Geo = () => {
    return(
        <div className="mt-5">
            <h1 className="text-3xl font-bold">Formas Geométricas</h1>
            <div className="flex items-center gap-x-8">
                <Square />
                <Circle />
            </div>
        </div>
    )
}