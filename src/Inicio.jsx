import { useEffect, useState } from 'react';
import Midia from "./Midia"
import Header from "./Header"

function Inicio() {
  const [filmes, setFilmes] = useState([{
    titulo: "Superman",
    autor: "Clark Kent",
    ano: 2056,
    avaliacao: 5,
    descricao: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus ut pretium massa. Nam tristique, felis non finibus mollis, nunc urna iaculis neque, in suscipit dui metus ac ex. Aliquam erat volutpat. Aenean fringilla diam suscipit gravida placerat. In iaculis nunc augue, sit amet gravida justo lobortis vitae. Nam ac erat dapibus, finibus mauris sed, luctus quam. Ut ut eros non felis rhoncus blandit ullamcorper at tortor. Maecenas cursus dictum sapien a vehicula. ",
    imgUrl: "https://m.media-amazon.com/images/M/MV5BOGMwZGJiM2EtMzEwZC00YTYzLWIxNzYtMmJmZWNlZjgxZTMwXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
  }, {
    titulo: "manSuper",
    autor: "Kent Clark",
    ano: 2096,
    avaliacao: 9,
    descricao: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus ut pretium massa. Nam tristique, felis non finibus mollis, nunc urna iaculis neque, in suscipit dui metus ac ex. Aliquam erat volutpat. Aenean fringilla diam suscipit gravida placerat. In iaculis nunc augue, sit amet gravida justo lobortis vitae. Nam ac erat dapibus, finibus mauris sed, luctus quam. Ut ut eros non felis rhoncus blandit ullamcorper at tortor. Maecenas cursus dictum sapien a vehicula. ",
    imgUrl: "https://m.media-amazon.com/images/M/MV5BOGMwZGJiM2EtMzEwZC00YTYzLWIxNzYtMmJmZWNlZjgxZTMwXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
  }, {
    titulo: "Jaws",
    autor: "Steven Spielberg",
    ano: 1975,
    avaliacao: 10,
    descricao: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus ut pretium massa. Nam tristique, felis non finibus mollis, nunc urna iaculis neque, in suscipit dui metus ac ex. Aliquam erat volutpat. Aenean fringilla diam suscipit gravida placerat. In iaculis nunc augue, sit amet gravida justo lobortis vitae. Nam ac erat dapibus, finibus mauris sed, luctus quam. Ut ut eros non felis rhoncus blandit ullamcorper at tortor. Maecenas cursus dictum sapien a vehicula. ",
    imgUrl: "https://cdn.europosters.eu/image/1300/116103.jpg",
  }, {
    titulo: "Filme com Nome Grande pra testar Truncamento e Busca por Palavras",
    autor: "Autor com Nome Grande pra testar Truncamento e Busca por Palavras",
    ano: 2025,
    avaliacao: 2,
    descricao: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus ut pretium massa. Nam tristique, felis non finibus mollis, nunc urna iaculis neque, in suscipit dui metus ac ex. Aliquam erat volutpat. Aenean fringilla diam suscipit gravida placerat. In iaculis nunc augue, sit amet gravida justo lobortis vitae. Nam ac erat dapibus, finibus mauris sed, luctus quam. Ut ut eros non felis rhoncus blandit ullamcorper at tortor. Maecenas cursus dictum sapien a vehicula. ",
    imgUrl: "https://cdn.europosters.eu/image/1300/116103.jpg",
  }]);
  const [filmesBusca, setFilmesBusca] = useState([]);
  const [busca, setBusca] = useState("")
  const [notaMin, setNotaMin] = useState(0)

  useEffect(() => {
    if (busca.trim() === "" && notaMin <= 0) {
      setFilmesBusca([]);
      return;
    }

    const resultados = filmes.filter((filme) =>
      (filme.titulo.toLowerCase().includes(busca.toLowerCase()) && filme.avaliacao >= (notaMin))
    );

    setFilmesBusca(resultados);
  }, [busca, notaMin])

  return (
    <>
      <div className='bg-linear-to-bl from-emerald-950 to-neutral-900'>
        <Header />
        <div>
          <div className="min-h-screen sm:mx-10 lg:mx-40 p-5 lg:px-10">
            <div className='grid grid-cols-1 md:grid-cols-2 gap-y-3 text-white'>
              <h1 className="text-4xl italic font-semibold">Filmes</h1>
              <div className='ml-auto grid grid-cols-3 items-center gap-2'>
                <input className='px-3 py-2 col-span-2 rounded-xl bg-black/25 focus:bg-black/50 outline-none transition-all'
                  type="text"
                  placeholder='Busca'
                  onInput={(event) => {
                    setBusca(event.target.value);
                  }} />
                <input className='px-3 py-2 col-span-1 rounded-xl bg-black/25 focus:bg-black/50 outline-none transition-all'
                  type="number"
                  placeholder='Nota mínima'
                  onInput={(event) => {
                    setNotaMin(Number(event.target.value) || 0)
                  }}
                />
              </div>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-5 mt-5'>
              {(filmesBusca.length <= 0 && (busca.trim() !== "" || notaMin > 0)) && (<h1 className='col-span-2 text-white text-lg text-right italic'>Nenhum filme foi encontrado :/</h1>)}
              {(filmesBusca.length > 0 ? filmesBusca : filmes).map((filme) => {
                return (
                  <Midia
                    titulo={filme.titulo}
                    ano={filme.ano}
                    autor={filme.autor}
                    avaliacao={filme.avaliacao}
                    descricao={filme.descricao}
                    imgUrl={filme.imgUrl}
                  />
                )
              })}
            </div>

          </div>
        </div>
      </div>
    </>
  )
}

export default Inicio
