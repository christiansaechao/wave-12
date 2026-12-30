import React from 'react'

type MovieCardType = {
    id: number;
    title: string;
    description: string;
}


export const MovieCard = ({ id, title, description }: MovieCardType) => {

    return (
        <div>
            <p>Movie ID: {id}</p>
            <h2>{title}</h2>
            <span>{description}</span>
        </div>
    )
}
