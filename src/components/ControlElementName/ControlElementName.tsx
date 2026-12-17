/*
 * Сторінка створення профілю. Покажи під полем адресу профілю, яка
 * оновлюється під час введення.
 * 1. Оголоси стан username — рядок, спочатку порожній.
 * 2. Зроби поле контрольованим: value зі стану username, onChange
 *    з обробником handleChange.
 * 3. Під час рендеру отримай частину адреси з username готовою функцією
 *    toSlug і виведи її в абзаці після "example.com/@".
 */

import { useState } from 'react';
import styles from './ControlElementName.module.css';

const toSlug = (text: string) => text.trim().toLowerCase().replaceAll(' ', '-');

export function ControlElementName() {
  const [username, setUsername] = useState('');
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setUsername(event.currentTarget.value);
  };
  const slug = toSlug(username);
  return (
    <div className={styles.page}>
      <h1>Create your profile</h1>
      <label className={styles.label}>
        Username
        <input
          className={styles.input}
          type="text"
          value={username}
          onChange={handleChange}
        />
      </label>
      <p className={styles.preview}>Your profile: example.com/@{slug}</p>
    </div>
  );
}
