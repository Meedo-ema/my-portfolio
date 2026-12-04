import styles from "./About.module.css";
import profileImg from "../../assets/images/file_00000000fbf08210a086af14c7dec54d.png";

const About = () => {
  return (
    <section id="about" className={styles.aboutSection}>
      <div className={`${styles.aboutContainer} container`}>
        <figure className={styles.imgContainer}>
          <img src={profileImg} alt="Portrait of the developer" />
        </figure>
        <div className={styles.contentContainer}>
          <h2 className={styles.title}>A little about me.</h2>
          <p className={styles.brief}>
            I’m a front-end developer with a background in visual design. That
            experience shaped the way I approach interfaces, combining visual
            clarity with usability and attention to detail.
          </p>
          <p className={styles.brief}>
            I enjoy turning ideas into responsive, user-friendly web
            experiences. I’m continuously improving my skills in JavaScript and
            React while building projects that combine thoughtful design with
            clean, maintainable code.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
