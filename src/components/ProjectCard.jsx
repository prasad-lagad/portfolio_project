 import React from 'react'
// import Skillcard from '../props/Skills'
const ProjectCard = ({image,head,description,badge}) => {

    // let description = "A card component has a figure, a body part, and inside body there are title and actions parts"
    // let badge = "New"
    return (
        <>
            <div className="card bg-base-100 w-96 shadow-sm">
                <figure>
                    <img
                        src={image}
                        alt="Shoes" />
                </figure>
                <div className="card-body">
                    <h2 className="card-title">
                        {head}
                        <div className="badge badge-secondary">{badge}</div>
                    </h2>
                    <p>{description}</p>
                    <div className="card-actions justify-end">
                        
                    </div>
                </div>
            </div>
        </>
    )
}

export default ProjectCard
  
  
