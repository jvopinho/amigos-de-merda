import type React from "react";

import './index.css'

export const Card: React.FC<{ draw: boolean, text: string, sfw: boolean }> = ({ draw, text, sfw }) => {
    console.log(draw);
    return (
        <div className={`card ${draw ? ' draw' : ''} ${!draw ? ' leave' : ''} ${sfw ? '' : 'nsfw'}`}>
            <div className="top"></div>
            <p>{text}</p>
            <div className="bottom" />
        </div>
    )
}