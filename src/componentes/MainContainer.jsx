import Card from "./Card"
import { teamMembers } from "../team"


function MainContainer() {
    return (
        <main className="p-[20px]">
            <div className="grid grid-cols-2 gap-x-[20px] md:grid-cols-3">
                {teamMembers.map(({id, nombre, rol, photo})=>(
                    <Card
                    key={id}
                    name={nombre}
                    rol={rol}
                    foto={photo}
                    estilo={id % 2 ===0 ? "mt-10" : "mt-0"}
                    estilo2={id===2 || id===5 ? "md:mt-10" : "md:mt-0"}                    
                                                           
                    />
                ))}
            </div>

        </main>

    )
}
export default MainContainer
