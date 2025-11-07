function Header() {
    return (
        <>
            <div className="grid grid-cols-9 py-4 px-7 md:py-7 lg:px-25 shadow-sm bg-black/25 text-white">
                <div className="col-span-7 grid grid-flow-col auto-cols-max gap-2 lg:gap-10 overflow-scroll">
                    <button className="hover:cursor-pointer hover:text-shadow-xs hover:text-shadow-white hover:font-medium transition-all">Botao 1</button>
                    <button className="hover:cursor-pointer hover:text-shadow-xs hover:text-shadow-white hover:font-medium transition-all">Botao 2</button>
                    <button className="hover:cursor-pointer hover:text-shadow-xs hover:text-shadow-white hover:font-medium transition-all">Botao 3</button>
                    <button className="hover:cursor-pointer hover:text-shadow-xs hover:text-shadow-white hover:font-medium transition-all">Botao 4</button>
                </div>
                <div className="col-span-2 ml-auto content-end">
                    <button className="hover:cursor-pointer hover:text-shadow-xs hover:text-shadow-white hover:font-medium transition-all" href="">Login</button>
                </div>
            </div>
        </>
    )
}

export default Header;