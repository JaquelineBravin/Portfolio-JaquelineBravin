import styles from './Projects.module.css';

function Projects() {
  return (
    <div className={styles['home-projects']}>
      <h3>Projects</h3>
      <div className={styles['home-projects-list']}>
        <a
          target="_blank"
          href="https://github.com/JaquelineBravin/CrudComBancoDeDados-NodeJs.git"
        >
          NodeJs API com CRUD
        </a>
        <a
          target="_blank"
          href="https://github.com/JaquelineBravin/GithubUsers-JavaScript.git"
        >
          Github Users
        </a>
        <a
          target="_blank"
          href="https://github.com/JaquelineBravin/MovieApp-JavaScript.git"
        >
          TMDB MovieApp
        </a>
        <a
          target="_blank"
          href="https://github.com/JaquelineBravin/Microsservico-NodeJS.git"
        >
          Microsserviço NodeJs
        </a>
        <a
          target="_blank"
          href="https://github.com/JaquelineBravin/GeradorDePodcasts-NodeJS.git"
        >
          Manager de Podcast
        </a>
        <a></a>
        <a></a>
        <a></a>
        <a
          target="_blank"
          className={styles['see-more']}
          href="https://github.com/JaquelineBravin"
        >
          See more
        </a>
      </div>
    </div>
  );
}

export default Projects;
