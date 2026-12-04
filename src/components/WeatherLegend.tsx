import '../styles/WeatherLegend.scss'

export default function WeatherLegend(){
  return (
    <section className="weather-card">
      <h3>WEIRD WEATHER FORECAST KEY</h3>
      <ul>
        <li>
          <span
            className='weather-icon'
            role="img"
            aria-label=""
            style={{WebkitMask: `url(/images/weirdweather/weirdweather-overcast@2x.png) center / 32px 32px no-repeat`, mask: `url(/images/weirdweather/weirdweather-overcast@2x.png) center / 32px 32px no-repeat`}}
          /> 
          <span className='weather-text'>OVERCAST: NO EFFECT</span>
        </li>
        <li>
          <span
            className='weather-icon'
            role="img"
            aria-label=""
            style={{WebkitMask: `url(/images/weirdweather/weirdweather-rays@2x.png) center / 32px 32px no-repeat`, mask: `url(/images/weirdweather/weirdweather-rays@2x.png) center / 32px 32px no-repeat`}}
          /> 
          <span className='weather-text'>CREPUSCULAR RAYS: +1&nbsp;REASON AT START</span>
        </li>
        <li>
          <span
            className='weather-icon'
            role="img"
            aria-label=""
            style={{WebkitMask: `url(/images/weirdweather/weirdweather-mist@2x.png) center / 32px 32px no-repeat`, mask: `url(/images/weirdweather/weirdweather-mist@2x.png) center / 32px 32px no-repeat`}}
          /> 
          <span className='weather-text'>THICK MIST: -10%&nbsp;TO HIT IN COMBAT</span>
        </li>
        <li>
          <span
            className='weather-icon'
            role="img"
            aria-label=""
            style={{WebkitMask: `url(/images/weirdweather/weirdweather-rain@2x.png) center / 32px 32px no-repeat`, mask: `url(/images/weirdweather/weirdweather-rain@2x.png) center / 32px 32px no-repeat`}}
          /> 
          <span className='weather-text'>HEAVY RAIN: MAY GET DRENCHED OUTDOORS</span>
        </li>
        <li>
          <span
            className='weather-icon'
            role="img"
            aria-label=""
            style={{WebkitMask: `url(/images/weirdweather/weirdweather-heat@2x.png) center / 32px 32px no-repeat`, mask: `url(/images/weirdweather/weirdweather-heat@2x.png) center / 32px 32px no-repeat`}}
          /> 
          <span className='weather-text'>SCORCHING HEAT: EXTRA&nbsp;STAMINA DAMAGE</span>
        </li>
        <li>
          <span
            className='weather-icon'
            role="img"
            aria-label=""
            style={{WebkitMask: `url(/images/weirdweather/weirdweather-cold@2x.png) center / 32px 32px no-repeat`, mask: `url(/images/weirdweather/weirdweather-cold@2x.png) center / 32px 32px no-repeat`}}
          /> 
          <span className='weather-text'>COLD WAVE: EXTRA&nbsp;REASON DAMAGE</span>
        </li>
      </ul>
    </section>
  )
}