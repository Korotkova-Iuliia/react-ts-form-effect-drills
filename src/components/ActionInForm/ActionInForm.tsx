import styles from './ActionInForm.module.css';
export function ActionInForm() {
  const handleFormSubmit = (formData: FormData) => {
    const author = formData.get('author') as string;
    const comment = formData.get('comment') as string;
    console.log(`${author}: ${comment}`);
  };

  return (
    <div className={styles.page}>
      <form className={styles.page} action={handleFormSubmit}>
        <input type="text" name="author" defaultValue="Guest" />
        <input type="text" name="comment" />
        <button type="submit">Send</button>
      </form>
    </div>
  );
}
