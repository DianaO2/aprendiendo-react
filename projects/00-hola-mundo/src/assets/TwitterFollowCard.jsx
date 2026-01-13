import { useState } from "react"

export function TwitterFollowCard({children, userName , name, initialIsFollowing}){
    const [isfollowing, setIsFollowing ]= useState(initialIsFollowing)
    
    const text = isfollowing ? 'Siguiendo' : 'Seguir'
    const buttonClassName = isfollowing ? 'tw-followCard-button is-following' : 'tw-followCard-button'

    const handleClick = () =>{
        setIsFollowing(!isfollowing)
    }


    return(
        <article className='tw-followCard'>
            <header className='tw-followCard-header'>
                <img
                className='tw-followCard-avatar'     
                alt="Avatar de twitch"   
                src={`https://unavatar.io/${userName}`}
                />
                <div className='tw-followCard-info'>
                    <strong>{children}</strong>
                    <span
                    className= 'tw-followCard-infoUserName'>@{userName}</span>
                </div>
            </header>
            <aside>
                <button  className={buttonClassName}onClick={handleClick}>
                    <span className="tw-followCard-text">{text}</span>
                    <span className="tw-followCard-stopFollow">Dejar de seguir</span>
                </button>
            </aside>
        </article>
    )
}