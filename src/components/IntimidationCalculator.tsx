// This is an extra little widget to calculate the Intimidation value used by the game for the THREATEN action in the Schoolyard, in order to forcibly recruit Students while you
// either have too low Charisma or already have 3 or more allies. The value must reach 100 or more for success.

import { ToggleButton } from "react-aria-components"

function clampNum(value:number){
  const lowNum = 0
  const highNum = 99
  return Math.min(Math.max(value, lowNum), highNum)
}

export default function IntimidationCalculator({
  stateBasis, noteSetter, weaponBasis, weaponSetter
}:{stateBasis:string[], noteSetter:React.Dispatch<React.SetStateAction<string>>[], weaponBasis:boolean, weaponSetter:React.Dispatch<React.SetStateAction<boolean>>}) {

  // Brought in the setters as an array, so have to refer to them correctly by index the way they're passed in. Don't screw the order up. I'm sure this can be done better without duplicate handlers, if so, do it.
  const handleChangeSTR = (event: React.ChangeEvent<HTMLInputElement>)=> {
    const clamped = clampNum(parseFloat(event.target.value))
    noteSetter[0](String(clamped))
  }
  const handleChangeDEX = (event: React.ChangeEvent<HTMLInputElement>)=> {
    const clamped = clampNum(parseFloat(event.target.value))
    noteSetter[1](String(clamped))
  }
  const handleChangeDOOM = (event: React.ChangeEvent<HTMLInputElement>)=> {
    const clamped = clampNum(parseFloat(event.target.value))
    noteSetter[2](String(clamped))
  }
  const handleWeaponChange = (isSelected: boolean)=> {
    weaponSetter(isSelected)
  }

  const strVal: number = parseFloat(stateBasis[0]) || 0
  const dexVal: number = parseFloat(stateBasis[1]) || 0
  const doomVal: number = parseFloat(stateBasis[2]) || 0
  const weaponVal: number = weaponBasis == true ? 20 : 0
  const threatCalculation: number = (strVal * 2) + (dexVal * 1.5) + (doomVal * 1.1) + weaponVal
  const intimidationSuccess: boolean = threatCalculation >= 100.0 ? true : false

  return (
    <article className='memo-article intimidation-calc'>
      <header>
        <h2>STUDENT INTIMIDATION CALCULATOR</h2>
      </header>
      <div className="int-stat-input-wrap">
        <label>
          <span aria-hidden='true'>STR:</span>
          <input 
            aria-label='Current Strength Stat'
            type='number'
            name="threat-strength"
            min={0}
            max={99}
            placeholder=""
            value={stateBasis[0]}
            onChange={handleChangeSTR}
          />
        </label>
        <label>
          <span aria-hidden='true'>DEX:</span>
          <input 
            aria-label='Current Dexterity Stat'
            type='number'
            name="threat-dexterity"
            min={0}
            max={99}
            placeholder=""
            value={stateBasis[1]}
            onChange={handleChangeDEX}
          />
        </label>
        <label>
          <span aria-hidden='true'>DOOM:</span>
          <input 
            aria-label='Current DOOM Amount'
            type='number'
            name="threat-doom"
            min={0}
            max={99}
            placeholder=""
            value={stateBasis[2]}
            onChange={handleChangeDOOM}
          />
        </label>
      </div>
      <div className="int-weapon-input-wrap">
        <ToggleButton
          className={'intimidation-weapon-button'}
          isSelected={weaponBasis}
          onChange={handleWeaponChange}
        >
          <span>WEAPON EQUIPPED</span>
        </ToggleButton>
      </div>
      <div className="int-calc-result">
        {`THREAT OUTCOME: `} <b>{intimidationSuccess ? <span className="pos">SUCCESS</span> : <span className="neg">FAILURE</span>}</b>
      </div>
    </article>
  )
}