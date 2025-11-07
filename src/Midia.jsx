import StarIcon from './assets/star.svg'

function Midia({ titulo, autor, ano, avaliacao, descricao, imgUrl }) {
    return (
        <div className="grid lg:grid-cols-5 py-5 px-6 gap-4 overflow-hidden bg-black/25 hover:bg-black/50 transition-all shadow-sm rounded-xl text-white">
            <div className="col-span-3 lg:col-span-2">
                <img src={imgUrl} alt="" className="h-full object-cover rounded-xl shadow-xl" />
            </div>

            <div className="grid col-span-3 space-y-3 w-full">
                <h1 className="font-black text-xl truncate" title={titulo}>{titulo}</h1>
                <div className="grid grid-cols-1 text-sm">
                    <p className="font-bold">{ano}</p>
                    <p className="truncate">{autor}</p>
                    <div className={"font-bold items-center ml-auto flex gap-1 " + (avaliacao > 7 ? "text-emerald-500" : (avaliacao > 4 ? "text-amber-300" : "text-red-500"))}>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="size-5">
                            <path fillRule="evenodd" d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401Z" clipRule="evenodd" />
                        </svg>

                        <p>{avaliacao}</p>
                    </div>
                </div>
                <div>
                    <p className="font-light text-justify italic line-clamp-3 lg:line-clamp-5">
                        {descricao}
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Midia;
