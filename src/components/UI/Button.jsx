import styles from './Button.module.css';

export default function Button({ children, textOnly, className, ...props }) {
  const cssClasses = [
    textOnly ? styles['button--text'] : styles.button,
    className
  ].filter(Boolean).join(' ');

  return (
    <button className={cssClasses} {...props}>
      {children}
    </button>
  );
}
