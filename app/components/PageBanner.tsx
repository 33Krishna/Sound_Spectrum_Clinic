import styles from "./PageBanner.module.css";
export function PageBanner({
  title,
  children,
  photo = false,
}: {
  title: React.ReactNode;
  children: React.ReactNode;
  photo?: boolean;
}) {
  return (
    <div className={styles.banner} data-photo={photo}>
      <h1>{title}</h1>
      <p>{children}</p>
    </div>
  );
}
