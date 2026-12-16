import styles from './formSubscribed.module.css';

export function FormSubscribed() {
  const handleFormSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const email = formData.get('email') as string;
    form.reset();
    console.log(`Subscribed: ${email}`);
  };
  return (
    <div className={styles.page}>
      <h1>Newsletter</h1>
      <form className={styles.form} onSubmit={handleFormSubmit}>
        <input className={styles.input} type="text" name="email" />
        <button className={styles.button} type="submit">
          Submit
        </button>
      </form>
    </div>
  );
}
