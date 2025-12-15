"use client"

import { useState, useEffect, useRef } from "react"

const NSFWBG = "https://host.loadingdev.qzz.io/raw/55w8yd.gif"
const NORMALCURSOR = "https://host.loadingdev.qzz.io/raw/ilxyud.png"
const POINTERCURSOR = "https://host.loadingdev.qzz.io/raw/9vtnft.png"

function App() {
  const [OHGODWHY, SETOHGODWHY] = useState(false)
  const [NSFWMODE, SETNSFWMODE] = useState(false)
  const [MOUSEPOS, SETMOUSEPOS] = useState({ x: -100, y: -100 })
  const [CURSORVISIBLE, SETCURSORVISIBLE] = useState(false)
  const [CURSORTYPE, SETCURSORTYPE] = useState("normal")
  const [TOASTSHOW, SETTOASTSHOW] = useState(false)
  const [SCROLLPROG, SETSCROLLPROG] = useState(0)
  const [HEADERSTUCK, SETHEADERSTUCK] = useState(false)
  const [DISCHINT, SETDISCHINT] = useState("Click to copy")
  const AUDIOREF = useRef(null)

  useEffect(() => {
    new Image().src = NORMALCURSOR
    new Image().src = POINTERCURSOR
    new Image().src = NSFWBG
  }, [])

  useEffect(() => {
    const MOVEIT = (e) => SETMOUSEPOS({ x: e.clientX, y: e.clientY })
    const ENTERTHIS = () => SETCURSORVISIBLE(true)
    const LEAVETHIS = () => SETCURSORVISIBLE(false)
    const SCROLLTHIS = () => {
      const scrolled =
        document.documentElement.scrollTop /
        (document.documentElement.scrollHeight - document.documentElement.clientHeight)
      SETSCROLLPROG(scrolled || 0)
      SETHEADERSTUCK(window.pageYOffset > 50)
    }
    document.addEventListener("mousemove", MOVEIT)
    document.addEventListener("mouseenter", ENTERTHIS)
    document.addEventListener("mouseleave", LEAVETHIS)
    window.addEventListener("scroll", SCROLLTHIS)
    return () => {
      document.removeEventListener("mousemove", MOVEIT)
      document.removeEventListener("mouseenter", ENTERTHIS)
      document.removeEventListener("mouseleave", LEAVETHIS)
      window.removeEventListener("scroll", SCROLLTHIS)
    }
  }, [])

  const STARTTHISMESS = () => {
    SETOHGODWHY(true)
    if (AUDIOREF.current) AUDIOREF.current.play()
  }

  const COPYNAMEPLS = () => {
    navigator.clipboard.writeText("ntenumeratekey").then(() => {
      SETTOASTSHOW(true)
      setTimeout(() => SETTOASTSHOW(false), 1200)
    })
  }

  const COPYDISCPLS = () => {
    navigator.clipboard.writeText("ntenumeratekey").then(() => {
      SETDISCHINT("Copied!")
      setTimeout(() => SETDISCHINT("Click to copy"), 2000)
    })
  }

  const HOVERINNN = () => SETCURSORTYPE("pointer")
  const HOVEROUTTT = () => SETCURSORTYPE("normal")

  const SCROLLTOTHIS = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <>
      <style>{`
        *,*::before,*::after{margin:0;padding:0;box-sizing:border-box;cursor:none!important}
        :root{--FUCKBG:#050508;--FUCKBG2:#0a0a10;--FUCKBG3:#12121a;--ACCENTBLUE:#5865F2;--ACCENTPURP:#8b5cf6;--ACCENTPINK:#a855f7;--GLOWBLUE:rgba(88,101,242,0.3);--TEXTWHITE:#f0f2f5;--TEXTGRAY:rgba(240,242,245,0.65);--TEXTDARK:rgba(240,242,245,0.4);--BORDERFAINT:rgba(255,255,255,0.06);--BORDERMED:rgba(255,255,255,0.1)}
        html{scroll-behavior:smooth}
        body{font-family:'Inter',system-ui,sans-serif;background:var(--FUCKBG);min-height:100vh;overflow-x:hidden;color:var(--TEXTWHITE);line-height:1.6;-webkit-font-smoothing:antialiased}
        ::selection{background:var(--ACCENTBLUE);color:#fff}
        .WHEREMYCURSOR{position:fixed;width:24px;height:24px;pointer-events:none;z-index:999999;transition:opacity 0.2s}
        .WHEREMYCURSOR img{width:100%;height:100%;object-fit:contain}
        .CLICKTOSTARTBRO{position:fixed;inset:0;z-index:9998;display:flex;align-items:center;justify-content:center;background:rgba(5,5,8,0.97);transition:opacity 0.5s ease}
        .CLICKTOSTARTBRO span{font-family:'JetBrains Mono',monospace;font-size:0.85rem;color:var(--ACCENTBLUE);text-transform:uppercase;letter-spacing:0.15em;animation:PULSEEEEE 2s ease-in-out infinite}
        @keyframes PULSEEEEE{0%,100%{opacity:0.5}50%{opacity:1}}
        .CLICKTOSTARTBRO.GONEEEE{opacity:0;pointer-events:none}
        .BGWRAPPERRRR{position:fixed;inset:0;z-index:0}
        .BGIMGGGGG{position:absolute;inset:0;background-size:cover;background-position:center;background-repeat:no-repeat;filter:blur(3px) brightness(0.35) saturate(1.1);transition:opacity 0.5s ease}
        .BGOVERLAYYYY{position:absolute;inset:0;background:linear-gradient(180deg,rgba(5,5,8,0.4) 0%,rgba(5,5,8,0.85) 100%)}
        .GRIDBACKGROUNDDD{position:absolute;inset:0;background:linear-gradient(135deg,#0a0a1a 0%,#1a0a20 25%,#200a1a 50%,#1a0515 75%,#0f0510 100%)}
        .GRIDLINESSSSS{position:absolute;inset:0;background-image:linear-gradient(rgba(120,40,160,0.25) 1px,transparent 1px),linear-gradient(90deg,rgba(120,40,160,0.25) 1px,transparent 1px);background-size:100px 100px;animation:GRIDSHIFTTT 25s linear infinite}
        @keyframes GRIDSHIFTTT{0%{background-position:0 0}100%{background-position:100px 100px}}
        .GRIDGLOWWWW{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 50%,rgba(139,92,246,0.08) 0%,transparent 60%);animation:GRIDPULSEEEE 8s ease-in-out infinite}
        @keyframes GRIDPULSEEEE{0%,100%{opacity:0.5;transform:scale(1)}50%{opacity:1;transform:scale(1.05)}}
        .SPOTIFYWIDGETTT{position:fixed;bottom:20px;right:20px;z-index:9998;background:rgba(18,18,18,0.95);backdrop-filter:blur(12px);padding:14px 18px;border-radius:10px;border:1px solid rgba(255,255,255,0.1);display:flex;align-items:center;gap:14px;min-width:280px;transition:all 0.3s ease}
        .SPOTIFYWIDGETTT:hover{border-color:rgba(30,215,96,0.4);box-shadow:0 8px 32px rgba(0,0,0,0.4)}
        .SPOTIFYALBUMM{width:50px;height:50px;border-radius:6px;background:linear-gradient(135deg,#1db954 0%,#191414 100%);display:flex;align-items:center;justify-content:center;flex-shrink:0;position:relative;overflow:hidden}
        .SPOTIFYALBUMM::before{content:'';position:absolute;inset:0;background:linear-gradient(45deg,rgba(255,255,255,0.1) 0%,transparent 50%);pointer-events:none}
        .SPOTIFYALBUMM svg{width:24px;height:24px;color:#fff}
        .SPOTIFYINFOOOO{flex:1;min-width:0}
        .SPOTIFYLABELLLL{font-size:0.65rem;color:#1db954;text-transform:uppercase;letter-spacing:0.08em;margin-bottom:4px;display:flex;align-items:center;gap:6px}
        .SPOTIFYLABELLLL::before{content:'';width:8px;height:8px;background:#1db954;border-radius:50%;animation:SPOTIFYPULSEEE 1.5s ease-in-out infinite}
        @keyframes SPOTIFYPULSEEE{0%,100%{opacity:0.5;transform:scale(0.9)}50%{opacity:1;transform:scale(1.1)}}
        .SPOTIFYTRACKKKK{font-size:0.9rem;font-weight:600;color:#fff;margin-bottom:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .SPOTIFYARTISTTT{font-size:0.75rem;color:rgba(255,255,255,0.6);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .SPOTIFYLOGOOO{width:20px;height:20px;color:#1db954;flex-shrink:0}
        .GRAINOVERLAYYYY{position:fixed;inset:0;pointer-events:none;z-index:9999;opacity:0.02;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
        .ORBFLOATYYY{position:fixed;border-radius:50%;filter:blur(120px);opacity:0.12;pointer-events:none;animation:FLOATTTTT 20s ease-in-out infinite}
        .ORBFLOATYYY1{width:500px;height:500px;background:var(--ACCENTBLUE);top:-100px;right:-80px}
        .ORBFLOATYYY2{width:400px;height:400px;background:var(--ACCENTPURP);bottom:-80px;left:-60px;animation-delay:-10s}
        @keyframes FLOATTTTT{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(40px,-40px) scale(1.05)}}
        .MAINCONTENTTT{position:relative;z-index:10;opacity:0;transform:translateY(20px);pointer-events:none;transition:opacity 0.6s ease,transform 0.6s ease}
        .MAINCONTENTTT.SHOWWWW{opacity:1;transform:translateY(0);pointer-events:auto}
        .PROGRESSBARRR{position:fixed;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,var(--ACCENTBLUE),var(--ACCENTPURP),var(--ACCENTPINK));transform-origin:left;z-index:9999}
        .HEADERRRRR{position:fixed;top:0;left:0;right:0;z-index:1000;padding:1.5rem 0;transition:all 0.4s cubic-bezier(0.16,1,0.3,1)}
        .HEADERRRRR.STUCKKKK{background:rgba(5,5,8,0.9);backdrop-filter:blur(20px) saturate(180%);border-bottom:1px solid var(--BORDERFAINT);padding:1rem 0}
        .HEADERINNERRRR{max-width:1200px;margin:0 auto;padding:0 2.5rem;display:flex;justify-content:space-between;align-items:center}
        .LOGONAMEEE{font-family:'JetBrains Mono',monospace;font-size:1.1rem;font-weight:700;color:var(--TEXTWHITE);text-decoration:none;letter-spacing:-0.02em;transition:color 0.3s}
        .LOGONAMEEE:hover{color:var(--ACCENTBLUE)}
        .NAVLISTTTT{display:flex;gap:2.5rem;list-style:none}
        .NAVLISTTTT button{background:none;border:none;color:var(--TEXTGRAY);font-family:inherit;font-size:0.875rem;font-weight:500;transition:color 0.3s;letter-spacing:-0.01em}
        .NAVLISTTTT button:hover{color:var(--TEXTWHITE)}
        .HEROOOOOO{min-height:100vh;display:flex;align-items:center;position:relative;padding:100px 2.5rem 3rem}
        .HEROINNNERRRR{position:relative;z-index:10;max-width:900px;text-align:center;margin:0 auto}
        .PFPPPPPP{width:140px;height:140px;border-radius:50%;object-fit:cover;border:3px solid var(--ACCENTBLUE);box-shadow:0 0 0 6px rgba(88,101,242,0.15),0 20px 60px rgba(0,0,0,0.5);margin:0 auto 2rem auto;display:block;transition:transform 0.4s ease,box-shadow 0.4s ease}
        .PFPPPPPP:hover{transform:scale(1.03);box-shadow:0 0 0 8px rgba(88,101,242,0.2),0 25px 70px rgba(0,0,0,0.6)}
        .NAMECLICKABLE{font-size:2rem;font-weight:800;color:var(--TEXTWHITE);margin-bottom:0.5rem;transition:color 0.3s;position:relative;display:inline-block;letter-spacing:-0.03em}
        .NAMECLICKABLE:hover{color:var(--ACCENTBLUE)}
        .COPIEDTOASTT{position:absolute;top:-35px;left:50%;transform:translateX(-50%) scale(0.9);background:var(--ACCENTBLUE);color:var(--TEXTWHITE);padding:0.3rem 0.8rem;border-radius:6px;font-family:'JetBrains Mono',monospace;font-size:0.7rem;opacity:0;pointer-events:none;transition:all 0.25s ease}
        .COPIEDTOASTT.SHOWWW{opacity:1;transform:translateX(-50%) scale(1);top:-40px}
        .HEROLABEL{font-family:'JetBrains Mono',monospace;font-size:0.75rem;color:var(--ACCENTPURP);text-transform:uppercase;letter-spacing:0.2em;margin-bottom:1.5rem}
        .HEROTITLE{font-size:clamp(2.5rem,6vw,4.5rem);font-weight:800;line-height:1.05;letter-spacing:-0.04em;margin-bottom:1.5rem}
        .GRADIENTTEXTTT{background:linear-gradient(135deg,var(--ACCENTBLUE),var(--ACCENTPURP),var(--ACCENTPINK));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
        .HERODESCCC{font-size:clamp(1rem,2vw,1.2rem);color:var(--TEXTGRAY);max-width:650px;margin:0 auto 2.5rem;line-height:1.8}
        .SOCIALLINKSSS{display:flex;gap:0.75rem;justify-content:center;margin-bottom:2rem}
        .SOCIALLNKKK{width:44px;height:44px;border-radius:12px;background:rgba(88,101,242,0.1);border:1px solid var(--BORDERFAINT);display:flex;align-items:center;justify-content:center;color:var(--ACCENTBLUE);text-decoration:none;transition:all 0.3s ease}
        .SOCIALLNKKK:hover{background:var(--ACCENTBLUE);color:var(--TEXTWHITE);transform:translateY(-3px);box-shadow:0 10px 30px rgba(88,101,242,0.3)}
        .SOCIALLNKKK svg{width:20px;height:20px}
        .BTNGROUPPP{display:flex;gap:1rem;flex-wrap:wrap;justify-content:center}
        .BTNNNN{display:inline-flex;align-items:center;gap:0.5rem;padding:1rem 2rem;font-family:'Inter',sans-serif;font-size:0.9rem;font-weight:600;text-decoration:none;border-radius:10px;transition:all 0.3s cubic-bezier(0.16,1,0.3,1);border:none;letter-spacing:-0.01em}
        .BTNPRIMARY{background:linear-gradient(135deg,var(--ACCENTBLUE),var(--ACCENTPURP));color:#fff;box-shadow:0 8px 30px rgba(88,101,242,0.35)}
        .BTNPRIMARY:hover{transform:translateY(-2px);box-shadow:0 12px 40px rgba(88,101,242,0.45)}
        .BTNSECONDARY{background:var(--FUCKBG3);color:var(--TEXTWHITE);border:1px solid var(--BORDERMED)}
        .BTNSECONDARY:hover{border-color:var(--ACCENTBLUE);transform:translateY(-2px);box-shadow:0 12px 40px rgba(0,0,0,0.4)}
        .SECTIONNN{padding:7rem 2.5rem}
        .CONTAINERRR{max-width:1200px;margin:0 auto}
        .SECTIONHEADDDD{margin-bottom:4rem;text-align:center}
        .SECTIONLABELLLL{font-family:'JetBrains Mono',monospace;font-size:0.75rem;color:var(--ACCENTBLUE);text-transform:uppercase;letter-spacing:0.2em;margin-bottom:1rem}
        .SECTIONTITLEEE{font-size:clamp(2.2rem,5vw,3.5rem);font-weight:800;letter-spacing:-0.03em;margin-bottom:1rem}
        .SECTIONDESCCCC{font-size:1.05rem;color:var(--TEXTGRAY);max-width:600px;line-height:1.8;margin:0 auto}
        .GRIDTWOCOLLL{display:grid;grid-template-columns:1.3fr 1fr;gap:4rem;align-items:start}
        .PARAGRAPHHH{font-size:1rem;color:var(--TEXTGRAY);line-height:1.9;margin-bottom:1.25rem}
        .PARAGRAPHHH strong{color:var(--TEXTWHITE);font-weight:600}
        .HIGHLIGHTBOXX{background:var(--FUCKBG2);border-left:3px solid var(--ACCENTBLUE);padding:1.5rem;border-radius:10px;margin:1.5rem 0}
        .HIGHLIGHTBOXX p{color:var(--TEXTGRAY);font-size:0.95rem;line-height:1.8;margin:0}
        .TAGCONTAINERRR{display:flex;flex-wrap:wrap;gap:0.75rem;margin-top:2rem}
        .TAGGGGG{font-family:'JetBrains Mono',monospace;font-size:0.8rem;color:var(--TEXTGRAY);background:var(--FUCKBG3);border:1px solid var(--BORDERMED);padding:0.5rem 1rem;border-radius:8px;transition:all 0.3s}
        .TAGGGGG:hover{border-color:var(--ACCENTBLUE);color:var(--ACCENTBLUE);transform:translateY(-2px)}
        .STATSCARDDD{background:var(--FUCKBG2);border:1px solid var(--BORDERMED);border-radius:16px;padding:2rem;position:relative;overflow:hidden}
        .STATSCARDDD::before{content:'';position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,var(--ACCENTBLUE),transparent);opacity:0.6}
        .STATITEMMMM{padding:1.25rem 0;border-bottom:1px solid var(--BORDERFAINT)}
        .STATITEMMMM:last-child{border-bottom:none}
        .STATVALUEEEE{font-size:2.5rem;font-weight:800;background:linear-gradient(135deg,var(--ACCENTBLUE),var(--ACCENTPURP));-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:0.25rem;letter-spacing:-0.02em}
        .STATLABELLLL{font-size:0.8rem;color:var(--TEXTDARK);text-transform:uppercase;letter-spacing:0.1em;font-weight:600}
        .GRIDFOURRR{display:grid;grid-template-columns:repeat(2,1fr);gap:1.5rem}
        .SKILLCARDDD{background:var(--FUCKBG2);border:1px solid var(--BORDERMED);border-radius:16px;padding:2rem;transition:all 0.35s ease}
        .SKILLCARDDD:hover{border-color:var(--ACCENTBLUE);transform:translateY(-5px);box-shadow:0 20px 50px rgba(0,0,0,0.4)}
        .SKILLICONDIV{width:52px;height:52px;background:linear-gradient(135deg,var(--ACCENTBLUE),var(--ACCENTPURP));border-radius:14px;display:flex;align-items:center;justify-content:center;margin-bottom:1.25rem;box-shadow:0 8px 24px rgba(88,101,242,0.25)}
        .SKILLICONDIV svg{width:26px;height:26px;color:#fff}
        .SKILLCARDDD h3{font-size:1.3rem;font-weight:700;margin-bottom:0.75rem;letter-spacing:-0.02em}
        .SKILLCARDDD p{color:var(--TEXTGRAY);font-size:0.95rem;line-height:1.7}
        .PROJECTGRIDDD{display:grid;gap:1.5rem}
        .PROJECTCARDDD{background:var(--FUCKBG2);border:1px solid var(--BORDERMED);border-radius:16px;padding:2rem;transition:all 0.35s ease}
        .PROJECTCARDDD:hover{border-color:var(--ACCENTBLUE);transform:translateY(-3px);box-shadow:0 15px 40px rgba(0,0,0,0.3)}
        .PROJECTHEADDD{display:flex;justify-content:space-between;align-items:start;margin-bottom:1rem}
        .PROJECTCARDDD h3{font-size:1.5rem;font-weight:700;letter-spacing:-0.02em}
        .BADGEEEE{font-family:'JetBrains Mono',monospace;font-size:0.7rem;padding:0.35rem 0.75rem;border-radius:6px;font-weight:600;text-transform:uppercase;letter-spacing:0.03em}
        .BADGEPROGRESS{background:rgba(88,101,242,0.1);color:var(--ACCENTBLUE);border:1px solid rgba(88,101,242,0.2)}
        .BADGECOMPLETE{background:rgba(139,92,246,0.1);color:var(--ACCENTPURP);border:1px solid rgba(139,92,246,0.2)}
        .BADGESOON{background:rgba(168,85,247,0.1);color:var(--ACCENTPINK);border:1px solid rgba(168,85,247,0.2)}
        .PROJECTCARDDD p{color:var(--TEXTGRAY);line-height:1.8;font-size:1rem}
        .CONTACTCENTERRR{max-width:700px;margin:0 auto;text-align:center}
        .CONTACTCARDDD{background:var(--FUCKBG2);border:1px solid var(--BORDERMED);border-radius:16px;padding:3rem;margin-top:2rem}
        .DISCORDBOXXX{font-family:'JetBrains Mono',monospace;font-size:1.3rem;color:var(--TEXTWHITE);background:var(--FUCKBG3);border:1px solid var(--BORDERMED);padding:1rem 1.5rem;border-radius:10px;display:inline-flex;align-items:center;gap:0.75rem;transition:all 0.3s}
        .DISCORDBOXXX:hover{border-color:var(--ACCENTBLUE)}
        .DISCORDBOXXX svg{width:24px;height:24px;color:var(--ACCENTBLUE)}
        .DISCORDHINTTT{font-size:0.85rem;color:var(--TEXTDARK);margin-top:0.75rem}
        .FOOTERRRRR{padding:2.5rem 2.5rem;border-top:1px solid var(--BORDERFAINT)}
        .FOOTERINNERRR{max-width:1200px;margin:0 auto;display:flex;justify-content:space-between;align-items:center}
        .FOOTERTEXTTT{color:var(--TEXTDARK);font-size:0.9rem}
        .FOOTERLINKSSS{display:flex;gap:1.5rem}
        .FOOTERLINKSSS button{background:none;border:none;color:var(--TEXTDARK);font-size:0.9rem;font-family:inherit;transition:color 0.3s}
        .FOOTERLINKSSS button:hover{color:var(--ACCENTBLUE)}
        .NSFWTOGGLEEEE{position:fixed;bottom:20px;left:20px;z-index:9998;display:flex;align-items:center;gap:10px;background:rgba(5,5,8,0.9);backdrop-filter:blur(12px);padding:12px 16px;border-radius:12px;border:1px solid var(--BORDERFAINT)}
        .NSFWTOGGLEEEE span{font-family:'JetBrains Mono',monospace;font-size:0.7rem;color:var(--ACCENTBLUE);text-transform:uppercase;letter-spacing:0.1em}
        .SWITCHHHH{position:relative;width:44px;height:24px;background:var(--FUCKBG3);border-radius:12px;transition:background 0.3s}
        .SWITCHHHH.ONNN{background:var(--ACCENTBLUE)}
        .SWITCHHHH::after{content:'';position:absolute;top:2px;left:2px;width:20px;height:20px;background:var(--TEXTWHITE);border-radius:50%;transition:transform 0.3s}
        .SWITCHHHH.ONNN::after{transform:translateX(20px)}
        @media(max-width:900px){.GRIDTWOCOLLL{grid-template-columns:1fr;gap:3rem}.GRIDFOURRR{grid-template-columns:1fr}}
        @media(max-width:600px){.HEADERINNERRRR{padding:0 1.5rem}.SECTIONNN{padding:5rem 1.5rem}.SKILLCARDDD,.PROJECTCARDDD{padding:1.5rem}.CONTACTCARDDD{padding:2rem}.FOOTERINNERRR{flex-direction:column;gap:1rem;text-align:center}.NAVLISTTTT{gap:1.5rem}.NAVLISTTTT button{font-size:0.8rem}.HEROOOOOO{padding:100px 1.5rem 2rem}}
      `}</style>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap"
        rel="stylesheet"
      />

      <div className="WHEREMYCURSOR" style={{ left: MOUSEPOS.x, top: MOUSEPOS.y, opacity: CURSORVISIBLE ? 1 : 0 }}>
        <img src={CURSORTYPE === "pointer" ? POINTERCURSOR : NORMALCURSOR} alt="" />
      </div>

      <div className={`CLICKTOSTARTBRO ${OHGODWHY ? "GONEEEE" : ""}`} onClick={STARTTHISMESS}>
        <span>click to enter</span>
      </div>

      <div className="BGWRAPPERRRR">
        <div className="GRIDBACKGROUNDDD"></div>
        <div className="GRIDLINESSSSS"></div>
        <div className="GRIDGLOWWWW"></div>
        <div className="BGIMGGGGG" style={{ backgroundImage: `url('${NSFWBG}')`, opacity: NSFWMODE ? 1 : 0 }}></div>
        <div className="BGOVERLAYYYY"></div>
      </div>
      <div className="GRAINOVERLAYYYY"></div>
      <div className="ORBFLOATYYY ORBFLOATYYY1"></div>
      <div className="ORBFLOATYYY ORBFLOATYYY2"></div>

      <div className="PROGRESSBARRR" style={{ transform: `scaleX(${SCROLLPROG})` }}></div>

      <header className={`HEADERRRRR ${HEADERSTUCK ? "STUCKKKK" : ""}`}>
        <div className="HEADERINNERRRR">
          <a href="#" className="LOGONAMEEE" onMouseEnter={HOVERINNN} onMouseLeave={HOVEROUTTT}>
            hollow
          </a>
          <nav>
            <ul className="NAVLISTTTT">
              <li>
                <button onClick={() => SCROLLTOTHIS("about")} onMouseEnter={HOVERINNN} onMouseLeave={HOVEROUTTT}>
                  About
                </button>
              </li>
              <li>
                <button onClick={() => SCROLLTOTHIS("skills")} onMouseEnter={HOVERINNN} onMouseLeave={HOVEROUTTT}>
                  Skills
                </button>
              </li>
              <li>
                <button onClick={() => SCROLLTOTHIS("work")} onMouseEnter={HOVERINNN} onMouseLeave={HOVEROUTTT}>
                  Work
                </button>
              </li>
              <li>
                <button onClick={() => SCROLLTOTHIS("contact")} onMouseEnter={HOVERINNN} onMouseLeave={HOVEROUTTT}>
                  Contact
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <div className={`MAINCONTENTTT ${OHGODWHY ? "SHOWWWW" : ""}`}>
        <section className="HEROOOOOO">
          <div className="HEROINNNERRRR">
            <img
              src="https://asset.fivethree.wtf/image.png"
              alt=""
              className="PFPPPPPP"
              onMouseEnter={HOVERINNN}
              onMouseLeave={HOVEROUTTT}
            />
            <h1 className="NAMECLICKABLE" onClick={COPYNAMEPLS} onMouseEnter={HOVERINNN} onMouseLeave={HOVEROUTTT}>
              <span className={`COPIEDTOASTT ${TOASTSHOW ? "SHOWWW" : ""}`}>Copied</span>
              hollow
            </h1>
            <div className="HEROLABEL">Remote Access Tool Developer & Game Hacker</div>
            <h2 className="HEROTITLE">
              Crafting <span className="GRADIENTTEXTTT">Advanced Tools</span> for Security Research
            </h2>
            <p className="HERODESCCC">
              Remote Access Tool Developer specializing in Game Hacking, External Hooking, NT Enumerations, and Reverse
              Engineering.
            </p>
            <div className="SOCIALLINKSSS">
              <a
                href="discord://-/users/1400146719219515562"
                className="SOCIALLNKKK"
                target="_blank"
                rel="noreferrer"
                onMouseEnter={HOVERINNN}
                onMouseLeave={HOVEROUTTT}
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                </svg>
              </a>
              <a
                href="https://github.com"
                className="SOCIALLNKKK"
                target="_blank"
                rel="noreferrer"
                onMouseEnter={HOVERINNN}
                onMouseLeave={HOVEROUTTT}
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
              </a>
            </div>
            <div className="BTNGROUPPP">
              <button
                className="BTNNNN BTNPRIMARY"
                onClick={() => SCROLLTOTHIS("work")}
                onMouseEnter={HOVERINNN}
                onMouseLeave={HOVEROUTTT}
              >
                View Projects
              </button>
              <button
                className="BTNNNN BTNSECONDARY"
                onClick={() => SCROLLTOTHIS("contact")}
                onMouseEnter={HOVERINNN}
                onMouseLeave={HOVEROUTTT}
              >
                Get In Touch
              </button>
            </div>
          </div>
        </section>

        <section id="about" className="SECTIONNN">
          <div className="CONTAINERRR">
            <div className="SECTIONHEADDDD">
              <div className="SECTIONLABELLLL">About</div>
              <h2 className="SECTIONTITLEEE">Who I am</h2>
              <p className="SECTIONDESCCCC">
                A specialized developer focused on low-level systems, game hacking, and security research.
              </p>
            </div>
            <div className="GRIDTWOCOLLL">
              <div>
                <p className="PARAGRAPHHH">
                  I'm <strong>hollow</strong>, a Remote Access Tool Developer with deep expertise in{" "}
                  <strong>game hacking</strong>, particularly <strong>external implementations</strong>. I specialize in
                  crafting sophisticated tools that interact with processes at the lowest levels.
                </p>
                <p className="PARAGRAPHHH">
                  My skillset includes <strong>external hooking</strong>, writing <strong>NT enumerations</strong>,{" "}
                  <strong>reverse engineering</strong> complex binaries, and developing{" "}
                  <strong>simple internal cheats</strong>. I bridge the gap between system-level programming and
                  practical security research.
                </p>
                <div className="HIGHLIGHTBOXX">
                  <p>
                    My work focuses on understanding how systems operate at their core, enabling me to develop tools
                    that interact seamlessly with target processes while maintaining stealth and efficiency.
                  </p>
                </div>
                <div className="TAGCONTAINERRR">
                  <span className="TAGGGGG">External Hooking</span>
                  <span className="TAGGGGG">NT API</span>
                  <span className="TAGGGGG">Reverse Engineering</span>
                  <span className="TAGGGGG">C/C++</span>
                  <span className="TAGGGGG">Game Hacking</span>
                  <span className="TAGGGGG">Memory Manipulation</span>
                </div>
              </div>
              <div className="STATSCARDDD">
                <div className="STATITEMMMM">
                  <div className="STATVALUEEEE">3+</div>
                  <div className="STATLABELLLL">Years Experience</div>
                </div>
                <div className="STATITEMMMM">
                  <div className="STATVALUEEEE">25+</div>
                  <div className="STATLABELLLL">Projects Developed</div>
                </div>
                <div className="STATITEMMMM">
                  <div className="STATVALUEEEE">∞</div>
                  <div className="STATLABELLLL">Lines of Assembly</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="SECTIONNN">
          <div className="CONTAINERRR">
            <div className="SECTIONHEADDDD">
              <div className="SECTIONLABELLLL">Skills</div>
              <h2 className="SECTIONTITLEEE">What I do</h2>
              <p className="SECTIONDESCCCC">Core competencies in low-level development and security research.</p>
            </div>
            <div className="GRIDFOURRR">
              <div className="SKILLCARDDD" onMouseEnter={HOVERINNN} onMouseLeave={HOVEROUTTT}>
                <div className="SKILLICONDIV">
                  <svg fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.6 16.6l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4m-5.2 0L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4z" />
                  </svg>
                </div>
                <h3>External Game Hacking</h3>
                <p>
                  Developing external cheats and tools using memory manipulation, pattern scanning, and process
                  injection techniques.
                </p>
              </div>
              <div className="SKILLCARDDD" onMouseEnter={HOVERINNN} onMouseLeave={HOVEROUTTT}>
                <div className="SKILLICONDIV">
                  <svg fill="currentColor" viewBox="0 0 24 24">
                    <path d="M4 1h16a1 1 0 011 1v4a1 1 0 01-1 1H4a1 1 0 01-1-1V2a1 1 0 011-1m0 8h16a1 1 0 011 1v4a1 1 0 01-1 1H4a1 1 0 01-1-1v-4a1 1 0 011-1m0 8h16a1 1 0 011 1v4a1 1 0 01-1 1H4a1 1 0 01-1-1v-4a1 1 0 011-1M9 5h1V3H9v2m0 8h1v-2H9v2m0 8h1v-2H9v2z" />
                  </svg>
                </div>
                <h3>NT API & Enumerations</h3>
                <p>
                  Expert-level knowledge of Windows NT API, writing custom enumerations, and leveraging undocumented
                  system calls.
                </p>
              </div>
              <div className="SKILLCARDDD" onMouseEnter={HOVERINNN} onMouseLeave={HOVEROUTTT}>
                <div className="SKILLICONDIV">
                  <svg fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 3c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2m0 14c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2m-9-7c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2m18 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2M5.99 4.64a2 2 0 10-.01 4.01 2 2 0 00.01-4.01m12.02 0a2 2 0 10-.01 4.01 2 2 0 00.01-4.01M5.99 15.35a2 2 0 10-.01 4.01 2 2 0 00.01-4.01m12.02 0a2 2 0 10-.01 4.01 2 2 0 00.01-4.01z" />
                  </svg>
                </div>
                <h3>Reverse Engineering</h3>
                <p>
                  Proficient in IDA Pro, Ghidra, and x64dbg for analyzing binaries, understanding protection mechanisms,
                  and finding vulnerabilities.
                </p>
              </div>
              <div className="SKILLCARDDD" onMouseEnter={HOVERINNN} onMouseLeave={HOVEROUTTT}>
                <div className="SKILLICONDIV">
                  <svg fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                  </svg>
                </div>
                <h3>Internal Development</h3>
                <p>
                  Creating simple internal cheats with DLL injection, hooking DirectX/OpenGL, and implementing ESP,
                  aimbot, and other features.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="work" className="SECTIONNN">
          <div className="CONTAINERRR">
            <div className="SECTIONHEADDDD">
              <div className="SECTIONLABELLLL">Work</div>
              <h2 className="SECTIONTITLEEE">Featured Projects</h2>
              <p className="SECTIONDESCCCC">A selection of my most sophisticated tools and research.</p>
            </div>
            <div className="PROJECTGRIDDD">
              <div className="PROJECTCARDDD" onMouseEnter={HOVERINNN} onMouseLeave={HOVEROUTTT}>
                <div className="PROJECTHEADDD">
                  <h3>Sentinel DX</h3>
                  <span className="BADGEEEE BADGEPROGRESS">In Progress</span>
                </div>
                <p>
                  Full-featured Remote Access Tool with encrypted C2 communication, keylogging, screen capture, and
                  process manipulation capabilities.
                </p>
              </div>
              <div className="PROJECTCARDDD" onMouseEnter={HOVERINNN} onMouseLeave={HOVEROUTTT}>
                <div className="PROJECTHEADDD">
                  <h3>Kronos Framework</h3>
                  <span className="BADGEEEE BADGESOON">Coming Soon</span>
                </div>
                <p>
                  The definitive framework for external analysis. Kronos provides a zero-latency, read-only external interface to real-time application state. Empower your automation, testing, and research capabilities with a framework engineered for absolute precision, stealth, and performance.
                </p>
              </div>
              <div className="PROJECTCARDDD" onMouseEnter={HOVERINNN} onMouseLeave={HOVEROUTTT}>
                <div className="PROJECTHEADDD">
                  <h3>NT API Wrapper Library</h3>
                  <span className="BADGEEEE BADGESOON">Coming Soon</span>
                </div>
                <p>
                  Comprehensive C++ library providing clean interfaces to native NT APIs with custom enumeration
                  functions and advanced process manipulation.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="SECTIONNN">
          <div className="CONTAINERRR">
            <div className="CONTACTCENTERRR">
              <div className="SECTIONHEADDDD">
                <div className="SECTIONLABELLLL">Contact</div>
                <h2 className="SECTIONTITLEEE">Let's Connect</h2>
                <p className="SECTIONDESCCCC">
                  Interested in working together? Reach out and let's discuss your project.
                </p>
              </div>
              <div className="CONTACTCARDDD">
                <div className="DISCORDBOXXX" onClick={COPYDISCPLS} onMouseEnter={HOVERINNN} onMouseLeave={HOVEROUTTT}>
                  <svg fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128 10.2 10.2 0 00.372-.292.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                  </svg>
                  ntenumeratekey
                </div>
                <p className="DISCORDHINTTT">{DISCHINT}</p>
              </div>
            </div>
          </div>
        </section>

        <footer className="FOOTERRRRR">
          <div className="FOOTERINNERRR">
            <p className="FOOTERTEXTTT">© 2025 hollow. All rights reserved.</p>
            <div className="FOOTERLINKSSS">
              <button onClick={() => SCROLLTOTHIS("about")} onMouseEnter={HOVERINNN} onMouseLeave={HOVEROUTTT}>
                About
              </button>
              <button onClick={() => SCROLLTOTHIS("skills")} onMouseEnter={HOVERINNN} onMouseLeave={HOVEROUTTT}>
                Skills
              </button>
              <button onClick={() => SCROLLTOTHIS("work")} onMouseEnter={HOVERINNN} onMouseLeave={HOVEROUTTT}>
                Work
              </button>
              <button onClick={() => SCROLLTOTHIS("contact")} onMouseEnter={HOVERINNN} onMouseLeave={HOVEROUTTT}>
                Contact
              </button>
            </div>
          </div>
        </footer>
      </div>

      <div className="NSFWTOGGLEEEE">
        <span>NSFW</span>
        <div
          className={`SWITCHHHH ${NSFWMODE ? "ONNN" : ""}`}
          onClick={() => SETNSFWMODE(!NSFWMODE)}
          onMouseEnter={HOVERINNN}
          onMouseLeave={HOVEROUTTT}
        ></div>
      </div>
    </>
  )
}

export default App
