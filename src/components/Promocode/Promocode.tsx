import styles from './Promocode.module.css';
export function Promocode() {
  const handleFormSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;

    console.dir(form.elements);
    const formData = new FormData(form);
    const promoCode = formData.get('promoCode') as string;

    console.log('Promo code:', promoCode);
    form.reset();
  };

  return (
    <form className={styles.page} onSubmit={handleFormSubmit}>
      <input className={styles.input} type="text" name="promoCode" />
      <button className={styles.button} type="submit">
        Apply
      </button>
    </form>
  );
}
