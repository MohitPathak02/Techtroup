import React from 'react'
import { motion } from 'framer-motion'

export default function ProjectCard({project}){
  return (
    <motion.a href="#" className="project-card" whileHover={{ scale: 1.02 }}>
      <div className="project-card__image" style={{backgroundImage:`url(${project.image})`}}/>
      <div className="project-card__meta">
        <div className="project-card__title">{project.title}</div>
        <span className="project-card__tag">{project.tag}</span>
        {project.desc && <div className="project-card__desc">{project.desc}</div>}
      </div>
    </motion.a>
  )
}
