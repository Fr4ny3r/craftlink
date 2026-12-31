import { auth } from "@/src/auth";
import { PlayerProfile, EDITION_COLORS, STYLE_COLORS, colorProfile } from "../../types";

export default async function TargetProfile({ usuario }: { usuario: PlayerProfile }) {
    const session = await auth();

    const randomNumber = Math.floor(Math.random() * colorProfile.length);
    
    
    return (
          <>
          <article className="relative bg-[var(--surface)] border-2 h-70 w-100 border-[var(--surface2)]/30 hover:bg-surface2/80 rounded-2xl card-border max-w-md p-4 flex flex-col gap-3 transition group">
                  {session?.user?.id === usuario.userId && (
                    <span className="absolute top-0 left-0 text-[11px] px-4 py-2 font-mono rounded-xl text-[var(--brand)]">Tú</span>
                  )}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="relative shrink-0">
                        <div className="w-12 h-12 rounded-xl flex items-center justify-center font-mono font-bold text-sm text-white shadow">
                          {usuario.profilephoto ? (
                            <img src={usuario.profilephoto} alt="Profile" className="w-full h-full object-cover rounded-xl" />
                          ) : ( 
                            <span className={`bg-${colorProfile[randomNumber]}/10 border-2 border-${colorProfile[randomNumber]}/30 rounded-xl  w-full h-full flex items-center justify-center text-white`}> {usuario.gamertag.slice(0, 2).toUpperCase()} </span>
                          )}
                        </div>
                        <span className={`w-3 h-3 rounded-full border-2 border-[var(--surface)] absolute -bottom-0.5 -right-0.5 ${usuario.online ? 'bg-green-500 online-dot' : 'bg-gray-500'} `}></span>
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <h3 className="text-sm font-bold text-white truncate cursor-pointer hover:text-brand transition">{usuario.gamertag}</h3>
                          {usuario.hasMic && (
                            <svg className=" w-3.5 h-3.5 text-green-500 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"/>
                            </svg>
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-1.5 mt-1">
                          {usuario.edition && (
                            <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${EDITION_COLORS[usuario.edition] || 'bg-bg text-gray-300 border border-white/[0.06]'}`}>
                              {usuario.edition}
                            </span>
                          )}
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-bg text-white border border-white/[0.3] bg-black/[0.1]">{usuario.mcVersion}</span>
                        </div>
                      </div>
                    </div>
        
                    <div className="text-right shrink-0">
                      <span className="text-xs text-[var(--brand)] font-mono font-bold text-brand">{usuario.trustScore}%</span>
                      <p className="text-[10px] font-mono text-gray-500">Trust {usuario.trustScore}</p>
                    </div>
                  </div>
        
                  {/* <!-- Bio snippet --> */}
                  <p className="text-[14px] h-full text-gray-400 leading-relaxed line-clamp-2">{usuario.bio ? usuario.bio : '---'}</p>
        
                  {/* <!-- Tags --> */}
                  <div className="flex flex-wrap gap-1.5">
                    
                    {usuario.playStyles.map(s => (
                      <span className={`text-[10px] font-medium px-2 py-0.5 rounded-md border ${STYLE_COLORS[s] || 'bg-bg text-gray-300 border-white/10'}`}>
                        {s}
                      </span>
                    ))}
                  </div>
        
                  {/* <!-- Horario y región --> */}
                  <div className="flex items-center justify-between text-[11px] font-mono text-gray-500 pt-1">
                    <span className="truncate">{usuario.timezone}</span>
                    <span className="shrink-0 ml-2">{usuario.region}</span>
                  </div>
        
                  {/* <!-- Acciones directas --> */}
                  <div className="flex items-center gap-2 pt-3 mt-auto border-t border-white/[0.06]">
                    <button
                      className="flex-1 py-2 px-3 rounded-xl text-xs font-semibold transition flex items-center justify-center gap-1.5 ${
                        invited
                          ? 'bg-brand/15 text-brand border border-brand/30'
                          : 'bg-brand hover:bg-brandHover text-bg'
                      }"
                    >{usuario.trustScore}
                      ${true
                        ? <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/></svg> 
                        : <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4"/></svg>
                      }
                    </button>
                    <button
                      className="py-2 px-3 rounded-xl bg-bg hover:bg-white/10 border border-white/[0.08] text-xs font-medium text-gray-200 transition"
                    >
                      Ver perfil
                    </button>
                    <button
                      className="p-2 rounded-xl bg-bg hover:bg-danger/15 border border-white/[0.08] hover:border-danger/40 text-gray-400 hover:text-danger transition"
                      title="Reportar jugador"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9"/>
                      </svg>
                    </button>
                  </div>
                </article>
                </>
    )
}