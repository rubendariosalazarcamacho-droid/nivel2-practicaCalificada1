function Card({name, rol, foto, estilo, estilo2}) {
    return (
        <div className={`${estilo} flex flex-col w-[128px] h-[176px] relative md:w-[90%] md:h-[285px] ${estilo2}`}>
            <img className="w-[110px] md:w-[185px] md:h-[265px]" src={foto} alt={name} />
            <span className="origin-left rotate-90 top-[-7px] left-[118px] absolute text-[9px] whitespace-nowrap  md:left-[193px]">{rol}</span>
            <h2 className="text-[13px] font-bold">{name}</h2>
        </div>
    )
}
export default Card