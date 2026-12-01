import React, {useState} from 'react';
import {createRoot} from 'react-dom/client';
import './style.css';
const env=import.meta.env;
const site=env.VITE_SITE_NAME || 'DariioAnime';
const kick=env.VITE_KICK_CHANNEL || '';
const twitch=env.VITE_TWITCH_CHANNEL || '';
const youtube=env.VITE_YOUTUBE_VIDEO_ID || '';
const parent=encodeURIComponent(location.hostname);
const enc=encodeURIComponent;
const platforms=[['Twitch','T']];
function App(){
const [video,setVideo]=useState('Twitch');
const [chat,setChat]=useState('Twitch');
 const [menu,setMenu]=useState(false);
 const [showChat,setShowChat]=useState(true);
 const [reload,setReload]=useState(0);
 const urls={Kick:kick?`https://player.kick.com/${enc(kick)}`:'',Twitch:twitch?`https://player.twitch.tv/?channel=${enc(twitch)}&parent=${parent}&autoplay=false`:'',YouTube:/^[\w-]{11}$/.test(youtube)?`https://www.youtube.com/embed/${enc(youtube)}`:''};
 return <main className={'shell '+(!showChat?'wide':'')}>
 <section className="stream">
 <div className="player">{urls[video]?<iframe key={video+reload} title={`Directo de ${video}`} src={urls[video]} allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowFullScreen/>:<div className="offline"><span>▶</span><h2>Directo no configurado</h2><p>Configura el canal o vídeo de {video}.</p></div>}
 <button className="drawer-toggle" aria-label="Abrir menú" onClick={()=>setMenu(!menu)}>❯</button></div>
 <div className="toolbar"><div className="tools"><button className={'switch '+(showChat?'on':'')} role="switch" aria-checked={showChat} aria-label="Mostrar chat" onClick={()=>setShowChat(!showChat)}><i/></button><button className="plain" title="Recargar reproductor" onClick={()=>setReload(n=>n+1)}>↻</button></div>
 <div className="platforms">{platforms.map(([name,logo])=><button key={name} title={name} aria-label={name} aria-pressed={video===name} className={'platform '+name.toLowerCase()+(video===name?' active':'')} onClick={()=>setVideo(name)}>{logo}</button>)}</div>
 <div className="chat-switch">{['Twitch'].map((name,i)=><React.Fragment key={name}>{i===1&&<span>Chat</span>}<button aria-label={`Chat ${name}`} aria-pressed={chat===name} className={chat===name?'chosen':''} onClick={()=>{setChat(name);setShowChat(true)}}>{name==='Kick'?'K':'T'}</button></React.Fragment>)}</div></div>
 </section>
 {showChat&&<aside className="chat"><header><span>Chat</span><button className="plain" aria-label="Ocultar chat" onClick={()=>setShowChat(false)}>×</button></header>
 {chat==='Twitch'&&twitch?<iframe className="chat-frame" title="Chat de Twitch" src={`https://www.twitch.tv/embed/${enc(twitch)}/chat?parent=${parent}&darkpopout`}/>:<><div className="messages"><p className="notice">El chat de Kick se abre en su plataforma oficial.</p><div className="welcome"><b>{site}:</b> ¡Bienvenidos al directo!</div></div><footer><p>Inicia sesión para enviar mensajes</p>{kick?<a className="login" href={`https://kick.com/${enc(kick)}`} target="_blank" rel="noopener noreferrer"><strong>K</strong> Abrir chat en Kick ↗</a>:<p>Canal de Kick no configurado.</p>}</footer></>}
 </aside>}
 {menu&&<><button className="backdrop" aria-label="Cerrar menú" onClick={()=>setMenu(false)}/><nav className="drawer"><button className="plain" onClick={()=>setMenu(false)} aria-label="Cerrar menú">×</button><h2>{site}</h2><p>Elige dónde ver el directo</p>{platforms.map(([name])=><button key={name} onClick={()=>{setVideo(name);setMenu(false)}}>{name}</button>)}<small>Emisiones mediante reproductores oficiales.</small></nav></>}
 </main>
}
createRoot(document.getElementById('root')).render(<App/>);
