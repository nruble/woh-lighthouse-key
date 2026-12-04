

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer>
      <p>© {currentYear} Lighthouse Key<br />WORLD OF HORROR & related media and characters © panstasz</p>
      {/* <p>This site&rsquo;s code is open source under GNU General Public License v3.0. You may modify it, improve it, and rehost it, but anything made from it inherits the same open source license. GitHub repository</p> */}
      <p>This site does not track you, store, sell or do anything with your data.</p>
      <p><a href="https://ko-fi.com/nruble" target="_blank">Tip the site developer,</a> if you&rsquo;d like to.</p>
      {/* Mangled the phone number to hopefully avoid any weird bot crawling concerns while displaying it correctly. Fake in-game number to call, but is a real number in certain area codes. */}
      <p>For a fresh new style, dial <span style={{unicodeBidi: "bidi-override", direction: "rtl"}}>88<span></span>27-<span></span>424</span> between mysteries!</p>
    </footer>
  )
}