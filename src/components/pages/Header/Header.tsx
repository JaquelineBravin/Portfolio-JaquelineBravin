import styles from './Header.module.css';

const NAV_ITEMS = [
  { label: 'About', href: '/' },
  { label: 'Habilities', href: '/habilities' },
  { label: 'Projects', href: '/projects' },
  { label: 'Contact', href: '/contact' },
];

function Header() {
  return (
    <>
      <div className={styles.header}>
        <div className={styles.container}>
          <nav>
            {NAV_ITEMS.map((item) => (
              <a key={item.label} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </>
  );
}

export default Header;
