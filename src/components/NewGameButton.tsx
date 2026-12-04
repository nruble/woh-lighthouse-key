import { Button } from "react-aria-components"
import '../styles/NewGameButton.scss'

interface ControlStateTerms {
  setSelectedGlyphs: React.Dispatch<React.SetStateAction<Set<string>>>
  setCharacter: React.Dispatch<React.SetStateAction<string>>
  setBackstory: React.Dispatch<React.SetStateAction<string>>
  setOldGod: React.Dispatch<React.SetStateAction<string>>
  setEnemyTextNote: React.Dispatch<React.SetStateAction<string>>
  setMysteryTextNote: React.Dispatch<React.SetStateAction<string>>
  setMobileDisplayNotes: React.Dispatch<React.SetStateAction<boolean>>
  setThreatStrength: React.Dispatch<React.SetStateAction<string>>
  setThreatDexterity: React.Dispatch<React.SetStateAction<string>>
  setThreatDoom: React.Dispatch<React.SetStateAction<string>>
  setThreatWeapon: React.Dispatch<React.SetStateAction<boolean>>
}

export default function NewGameButton({
  setMobileDisplayNotes, setSelectedGlyphs, setCharacter, setBackstory, setOldGod, setEnemyTextNote, setMysteryTextNote, setThreatStrength,
  setThreatDexterity,
  setThreatDoom,
  setThreatWeapon}
  :ControlStateTerms) {

  const resetNewGame = ()=> {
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

  return (
    <div className="new-game-container">
      <Button
        className={'mobile-reset-newgame-button'}
        onPress={()=>{resetNewGame()}}
      >
        <span>NEW GAME</span>
      </Button>
    </div>
  )
}