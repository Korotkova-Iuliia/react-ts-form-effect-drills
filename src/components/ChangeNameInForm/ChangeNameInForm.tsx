/*
 * На сторінці профілю показано імʼя користувача. Зроби форму, яка його змінює.
 * 1. Оголоси стан displayName з початковим значенням "Anna" і покажи його
 *    в заголовку замість імені в розмітці.
 * 2. Під заголовком створи форму з текстовим полем displayName і кнопкою Save.
 *    Стилі вже лежать в App.module.css: дай формі клас form, полю — input.
 *    Поле має відкриватися з поточним імʼям зі стану.
 * 3. Напиши функцію handleFormSubmit і передай її формі через action. Прочитай
 *    у ній нове імʼя з поля displayName.
 * 4. Якщо нове імʼя порожнє, вийди з функції. Інакше запиши його в стан.
 */

import { useState } from 'react';
import styles from './ChangeNameInForm.module.css';

export function ChangeNameInForm() {
  const [displayName, setDisplayName] = useState('Anna');
  const handleFormSubmit = (formData: FormData) => {
    const newName = formData.get('displayName') as string;

    if (newName !== '') {
      setDisplayName(newName);
    }

    // if (newName === '') {
    //   return;
    // }
    // setDisplayName(newName);
  };
  return (
    <div className={styles.page}>
      <h1 className={styles.greeting}>Hello, {displayName}</h1>
      <form className={styles.form} action={handleFormSubmit}>
        <input className={styles.input} type="text" name="displayName" />
        <button className={styles.button} type="submit">
          Save
        </button>
      </form>
    </div>
  );
}
