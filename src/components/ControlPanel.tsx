import '../styles/ControlPanel.scss'
import lighthouseGlyphs from '../data/lighthouseglyphs.json'
import characters from '../data/character.json'
import backstories from '../data/backstory.json'
import oldgods from '../data/oldgods.json'
import type { Key } from 'react'
import { ToggleButton, ToggleButtonGroup, Separator, Button } from 'react-aria-components'

interface ControlStateTerms {
  selectedGlyphs: Set<string>
  setSelectedGlyphs: React.Dispatch<React.SetStateAction<Set<string>>>
  character: string
  setCharacter: React.Dispatch<React.SetStateAction<string>>
  backstory: string
  setBackstory: React.Dispatch<React.SetStateAction<string>>
  oldGod: string
  setOldGod: React.Dispatch<React.SetStateAction<string>>
  setEnemyTextNote: React.Dispatch<React.SetStateAction<string>>
  setMysteryTextNote: React.Dispatch<React.SetStateAction<string>>
  mobileDisplayNotes:boolean
  setMobileDisplayNotes: React.Dispatch<React.SetStateAction<boolean>>
  setThreatStrength: React.Dispatch<React.SetStateAction<string>>
  setThreatDexterity: React.Dispatch<React.SetStateAction<string>>
  setThreatDoom: React.Dispatch<React.SetStateAction<string>>
  setThreatWeapon: React.Dispatch<React.SetStateAction<boolean>>
}

type GlyphData = {
  name: string,
  description: string,
  iconUrl: string,
  type: string
}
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

type SelectionOption = {
  name: string,
  [key: string]: unknown
}

//Establishing character data as a record with a string for a key, and CharacterInfo for the value. So I can pull the starting stats to update state for the threat calculator. 
const charData: Record<string, CharacterInfo> = characters

// Function to loop over the lighthouse symbols and create the buttons in the group. Based on data in the lighthouseglyphs.json file.
// Glyph images on the buttons are in reality the <span>, with the image applied as a CSS mask. This allows for color swapping to match palettes without extra images or filter tricks.
// The span is a block of color, masked to match the shape of the image. The image is assigned inline here from the data, while the color is controlled in the SCSS file.
function createGlyphButtons(glyphDataSet:Array<GlyphData>, selectedGlyphs:Set<string>) {
  const glyphsAtMax = selectedGlyphs.size >= 6

  return glyphDataSet.map((glyph:GlyphData)=>{
    return (
      <ToggleButton 
        className={`control-panel-glyph-button`}
        key={glyph.name}
        id={glyph.name}
        isDisabled={glyphsAtMax && !selectedGlyphs.has(glyph.name)}
      >
        <span
          className={`control-panel-glyph-img`}
          role={"img"}
          aria-label={glyph.description}
          style={{WebkitMask: `url(${glyph.iconUrl}) center / 48px 48px no-repeat`, mask: `url(${glyph.iconUrl}) center / 48px 48px no-repeat`}}
        />
      </ToggleButton>  
    )
  })
}

//Creates the list of options for each of the dropdown selectors. Typing only cares that key value has a "name", up to you to make sure the data has what else it needs to display elsewhere what's been selected.
function createSelectOptions(selectionDataset:Record<string, SelectionOption>) {
  return Object.entries(selectionDataset).map((instance, index)=>{
      return <option value={instance[0]} id={instance[0]} key={`${instance[0]}${index}`} className="control-panel-select-option">{instance[1].name}</option>
    })
}

export default function ControlPanel({
  selectedGlyphs, setSelectedGlyphs, 
  character, setCharacter, 
  backstory, setBackstory, 
  oldGod, setOldGod, 
  setEnemyTextNote, 
  setMysteryTextNote, 
  mobileDisplayNotes, setMobileDisplayNotes,
  setThreatStrength,
  setThreatDexterity,
  setThreatDoom,
  setThreatWeapon
}:ControlStateTerms) {

  const updateCharacter = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const id:string = event.target.value || ''
    setCharacter(id)
    setThreatStrength(charData[id].startingStats.str || '0')
    setThreatDexterity(charData[id].startingStats.dex || '0')
  }
  const updateBackstory = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setBackstory(event.target.value)
  }
  const updateOldGod = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setOldGod(event.target.value)
  }
  const resetControlOptions = () => {
    setSelectedGlyphs(new Set())
    setCharacter('')
    setBackstory('')
    setOldGod('')
    setEnemyTextNote('')
    setMysteryTextNote('')
    setMobileDisplayNotes(false)
    setThreatStrength('')
    setThreatDexterity('')
    setThreatDoom('0')
    setThreatWeapon(false)
  }

  const continueForMobile = () => {
    setMobileDisplayNotes(true)
  }

  const updateGlyphs = (keys:Set<Key>)=> {
    const stringOfKeys = new Set(Array.from(keys, (key) => String(key)))
    setSelectedGlyphs(stringOfKeys)
  }

  return (
    <menu className={`control-panel-container`}>
      <span className='control-panel-gradient'></span>
      <div className={`control-panel-inner-wrap${mobileDisplayNotes ? ' collapse' : ''}`}>
        <p>This is an assistive planner for WORLD OF HORROR. Match your Lighthouse symbols and settings to generate an end game requirement to-do list and other helpful notes.</p>
        <section className='control-panel-main'>
          <h1>Lighthouse Door Glyphs</h1>
          <ToggleButtonGroup 
            className='control-panel-glyph-grid'
            selectionMode='multiple'
            selectedKeys={selectedGlyphs}
            onSelectionChange={updateGlyphs}
          >
            {createGlyphButtons(lighthouseGlyphs, selectedGlyphs)}
          </ToggleButtonGroup>
        </section>

        <Separator className='control-panel-divider'/>

        <section className='control-panel-second'>
          <p>For more assistance, match any of these to your run:</p>
          <select
            aria-label='Select your CHARACTER'
            id="characterSelect"
            name="Select your CHARACTER"
            value={character ?? ''}
            onChange={updateCharacter}
            className='control-panel-select'
          >
            <button>
              <selectedcontent></selectedcontent>
            </button>
            <option value="" disabled className="control-panel-select-option">Select your CHARACTER</option>
            {createSelectOptions(characters)}
          </select>

          <select
            aria-label='Select your BACKSTORY'
            id="backstorySelect"
            name="Select your BACKSTORY"
            value={backstory ?? ''}
            onChange={updateBackstory}
            className='control-panel-select'
          >
            <button>
              <selectedcontent></selectedcontent>
            </button>
            <option value="" disabled className="control-panel-select-option">Select your BACKSTORY</option>
            {createSelectOptions(backstories)}
          </select>

          <select
            aria-label='Select your OLD GOD'
            id="oldgodSelect"
            name="Select your OLD GOD"
            value={oldGod ?? ''}
            onChange={updateOldGod}
            className='control-panel-select'
          >
            <button>
              <selectedcontent></selectedcontent>
            </button>
            <option value="" disabled className="control-panel-select-option">Select your OLD GOD</option>
            {createSelectOptions(oldgods)}
          </select>
        </section>

        <section className='control-panel-extras'>
          <Button
            className={'control-panel-reset-button'}
            onPress={()=>{resetControlOptions()}}
          >
            <span>RESET</span>
          </Button>
          <Button
            className={'control-panel-continue-button'}
            onPress={()=>{continueForMobile()}}
          >
            <span>CONTINUE</span>
          </Button>
        </section>
      </div>
    </menu>
  )
}