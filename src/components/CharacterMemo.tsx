import rawData from '../data/character.json'
import '../styles/MemoArticles.scss'

interface CharacterInfo {
  name: string
  notes: {
    posStat: string
    negStat: string
    startBonus: string
    uniqueStatus: string
    prepItem: string
    other: string[]
  }
  startingStats: {
      str: string
      dex: string
      per: string
      knw: string
      chr: string
      lck: string
    }
}

const data: Record<string, CharacterInfo> = rawData //Typing the character data coming in for consumption.

function createOtherListItems(otherData:string[]) {
  return otherData.map((otherNote:string)=>{
    return <dt key={otherNote}>{otherNote}</dt>
  })
}

export default function CharacterMemo({id}:{id: string}){
  const character:CharacterInfo = data[id]

  if (!character) return null // bailing out if character id is not found

  return (
    <article className='memo-article memo-character'>
      <header>
        <p>CHARACTER</p>
        <h2>{character.name}</h2>
        <ul className='starting-stat-list'>
          <li><span className='starting-stat-label'>STR</span> {character.startingStats.str}</li>
          <li><span className='starting-stat-label'>DEX</span> {character.startingStats.dex}</li>
          <li><span className='starting-stat-label'>PER</span> {character.startingStats.per}</li>
          <li><span className='starting-stat-label'>KNW</span> {character.startingStats.knw}</li>
          <li><span className='starting-stat-label'>CHR</span> {character.startingStats.chr}</li>
          <li><span className='starting-stat-label'>LCK</span> {character.startingStats.lck}</li>
        </ul>
      </header>
      <dl>
        {character.notes.startBonus ? 
        <dt>{character.notes.startBonus}</dt> 
        : <></>}
        {character.notes.uniqueStatus ? 
        <dt><b>Unique Status:</b> {character.notes.uniqueStatus}</dt> 
        : <></>}
        {character.notes.prepItem ? 
        <dt><b>Prepare Item:</b> {character.notes.prepItem}</dt>  
        : <></>}
      </dl>
      {character.notes.other.length > 0 ? 
        <dl>
          {createOtherListItems(character.notes.other)}
        </dl>
      : <></>}
    </article>
  )
}