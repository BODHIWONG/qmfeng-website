/** Website signature: nine-palace structure, focused centre, stable axis. */
export default function BrandSignature({className=""}:{className?:string}){
  return <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false" className={className} fill="none">
    <path d="M17 4H4V17M31 4H44V17M44 31V44H31M17 44H4V31" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M17 17H31V31H17Z" stroke="currentColor" strokeWidth="1.2" transform="rotate(45 24 24)"/>
    <path d="M24 7V16M24 32V41M7 24H16M32 24H41" stroke="currentColor" strokeWidth="1.2"/>
    {/* Yin-yang core: original centre (24,24), original diameter 7.
        Negative space remains transparent on every background. */}
    <circle cx="24" cy="24" r="3.3" stroke="currentColor" strokeWidth=".4"/>
    <path d="M24 20.5A3.5 3.5 0 0 1 24 27.5A1.75 1.75 0 0 1 24 24A1.75 1.75 0 0 0 24 20.5Z M24 25.13a.62 .62 0 1 0 0 1.24a.62 .62 0 1 0 0 -1.24Z" fill="currentColor" fillRule="evenodd"/>
    <circle cx="24" cy="22.25" r=".62" fill="currentColor"/>
    <path d="M11 11h3v3h-3zM34 11h3v3h-3zM11 34h3v3h-3zM34 34h3v3h-3z" fill="currentColor" opacity=".55"/>
  </svg>;
}
