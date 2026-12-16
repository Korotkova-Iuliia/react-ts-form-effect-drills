import styles from './ActionInForm.module.css';
export function ActionInForm() {
  const handleFormSubmit = (formData: FormData) => {
    const author = formData.get('author') as string;
    const comment = formData.get('comment') as string;
    console.log(`${author}: ${comment}`);
  };

  return (
    <div className={styles.page}>
      <form className={styles.form} action={handleFormSubmit}>
        <input
          className={styles.input}
          type="text"
          name="author"
          defaultValue="Guest"
        />
        <input className={styles.input} type="text" name="comment" />
        <button className={styles.button} type="submit">
          Send
        </button>
      </form>
    </div>
  );
}
