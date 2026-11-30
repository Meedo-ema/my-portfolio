import { useEffect, useRef } from 'react';
import styles from './ProjectModal.module.css'
import { FaGithub } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";
import { IoMdClose } from "react-icons/io";

const ProjectModal = ({ closeModal, project }) => {
  const btnFocus = useRef()
  const projectModalFocus = useRef()

  useEffect(() => {
    if (projectModalFocus.current !== null) {
      const ableToFocus = Array.from(projectModalFocus.current.querySelectorAll('button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])'))
      if (ableToFocus.length > 0) {
        const handleTabKey = (e) => {
          if (e.key === "Tab" && !e.shiftKey) {
            if (document.activeElement === ableToFocus[ableToFocus.length - 1]) {
              e.preventDefault()
              ableToFocus[0].focus()
            }
            if (e.shiftKey === true && document.activeElement === ableToFocus[0]) {
              e.preventDefault()
              ableToFocus[ableToFocus.length - 1].focus()
            }
          }
        }
        document.addEventListener('keydown', handleTabKey)
        return () => {
          document.removeEventListener('keydown', handleTabKey)
        }
      }
    }
  }, [])

  useEffect(() => {
    if (btnFocus.current) {
      btnFocus.current.focus()
    }
    const previousOvelflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = previousOvelflow
    }
  }, [])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeModal()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [closeModal])

  return (
    <div className={styles.modalBack}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          closeModal()
        }
      }}>
      <div className={styles.projectModal} role='dialog' aria-modal='true' aria-labelledby='title' ref={projectModalFocus}>
        <div className={styles.modalHeader}>
          <button type='button' onClick={closeModal} aria-label="Close Project Modal" className={styles.closeModal} ref={btnFocus}
          >
            <IoMdClose />
          </button>
        </div>
        <div className={styles.modalContent}>
          <div className={styles.projectImg}>
            {project?.image
              ? <img src={project.image} alt={`${project.title} project preview`} />
              : <div>Image coming soon</div>
            }
          </div>
          <div className={styles.projectDetails}>
            <h3 id='title' className={styles.projectHeader}>
              {project?.title || "No Project!"}
            </h3>

            <div className={styles.projectDetails}>
              <p className={styles.projectDesc}>
                {project?.description || "No Project!"}
              </p>
              <p className={styles.projectType}>
                {project?.type || "No Project!"}
              </p>
              {project?.features?.length > 0 ?
                (<ul className={styles.projectFeatures}>
                  {project.features.map(feature => <li key={feature}>{feature}</li>)}
                </ul>)
                : "No Project Features To Display!"}
            </div>

            {project.technologies && (<div className={styles.techsContainer}>
              {project?.technologies?.map((tech) =>
                <span key={tech} className={styles.technology}>
                  {tech}
                </span>)}
            </div>)}

            <div className={styles.linksContainer}>
              {project.github ? (<a href={project?.github} target="_blank" rel='noopener noreferrer' aria-label='Githup repository'>
                <FaGithub />
              </a>) : ""}
              {project.demo ? (<a href={project?.demo} target="_blank" rel='noopener noreferrer' aria-label='live demo'>
                <FiExternalLink />
              </a>) : ""}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProjectModal
