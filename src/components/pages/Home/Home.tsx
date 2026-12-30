import styles from './Home.module.css';
import perfilImg from '../../../img/perfil.png';

function Home() {
  return (
    <>
      <div className={styles.home}>
        <div className={styles['home-container']}>
          <div className={styles['home-content']}>
            <div className={styles['profile']}>
              <img src={perfilImg} alt="Perfil" />
            </div>
            <div className={styles['home-bio']}>
              <h3>Hi, I'm</h3>
              <h1>Jaqueline Bravin</h1>
              <p>
                I'm Jaqueline, a front and back-end developer, with projects in
                JavaScript, TypeScript, NodeJs, ReactJs, databases and a few
                more... I worked 4 years as a technical support in an internet
                company, where I leard A LOT.
              </p>
              <p>
                Currently I am in my last year of my Barchelor's degree in
                Information Systems, aaand open to work! Feel free to check my
                projects and/or contact me! ;)
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
