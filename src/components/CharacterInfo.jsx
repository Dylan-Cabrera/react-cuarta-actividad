import { useFetch } from '../hooks/useFetch'
import { useCount } from '../hooks/useCount'
import { Loading } from './Loading'

export const CharacterInfo = () => {
    const [count,handleIncrement, handleDecrement, handleReset] = useCount(1)

        const {fetchData} = useFetch(`${count}`)
        const {data, isLoading} = fetchData
        const frases = data?.phrases.map((phrase) => <li className='bg-white border border-[#ffcc00] rounded-md p-2 my-1 italic'> {phrase} </li>)
  return (
    <div  className='text-center bg-[#fff8dc] border-4 border-[#ffcc00] rounded-xl p-6 my-10 mx-auto max-w-[600px] shadow-[0_0_15px_rgba(0,0,0,0.25)] font-[Trebuchet_MS,sans-serif]'> 
            <h1 className='text-[#ffcc00] text-3xl font-bold mb-2 drop-shadow-[2px_2px_0_#000]'>Los Simpsons api</h1>
        {isLoading ? (<Loading/>) : (
            <>
                <h2 className='text-[#0066cc] mb-2 text-xl drop-shadow-[1px_1px_0_#fff]'>Personajes:</h2>
                <img className='w-[220px] h-auto rounded-lg border-[3px] border-[#ffcc00] shadow-[0_0_10px_rgba(0,0,0,0.3)] my-5 bg-white mx-auto' src={`https://cdn.thesimpsonsapi.com/500/character/${count}.webp`}/>
                <h3 className='text-[#222] my-4 text-[1.2rem] font-semibold'> {data?.name} </h3>
                <h3 className='text-[#222] my-4 text-[1.2rem] font-semibold'> Descripción: </h3>
                <p className='bg-white border border-[#ffcc00] rounded-lg px-4 py-3 mx-auto mb-5 max-w-[500px] leading-relaxed text-[#333] shadow-[0_0_6px_rgba(0,0,0,0.1)]'>{data?.description}</p>
                <h3 className='text-[#222] my-4 text-[1.2rem] font-semibold'> Frases: </h3>
                <ul className='list-none p-0 mx-auto mb-5 max-w-[400px]'> {frases} </ul>
      </>
            
        )}
        <button onClick={() => handleDecrement(1)} disabled={isLoading|| count===1 } className='bg-[#ffcc00] text-black font-bold px-6 py-2.5 mx-2 my-2 rounded-lg shadow-[0_3px_6px_rgba(0,0,0,0.15)] transition-all duration-200 ease-in-out hover:bg-[#ffd633] hover:scale-105 disabled:bg-[#ccc] disabled:text-[#666] disabled:cursor-not-allowed'>Anterior</button>
        <button onClick={() => handleIncrement(1)} disabled={isLoading} className='bg-[#ffcc00] text-black font-bold px-6 py-2.5 mx-2 my-2 rounded-lg shadow-[0_3px_6px_rgba(0,0,0,0.15)] transition-all duration-200 ease-in-out hover:bg-[#ffd633] hover:scale-105 disabled:bg-[#ccc] disabled:text-[#666] disabled:cursor-not-allowed'>Siguiente</button>
    </div>
  )
}
