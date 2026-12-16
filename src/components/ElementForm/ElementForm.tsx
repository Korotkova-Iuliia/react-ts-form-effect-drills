import styles from './ElementForm.module.css';
import { useId, useState } from 'react';
type DeliveryData = {
  address: string;
  phone: string;
};

export function DeliveryForm() {
  const fieldId = useId();
  const [delivery, setDelivery] = useState<DeliveryData | null>(null);

  const handleFormSubmit = (formData: FormData) => {
    const rawAddress = formData.get('address');
    const rawPhone = formData.get('phone');

    const address = typeof rawAddress === 'string' ? rawAddress.trim() : '';
    const phone = typeof rawPhone === 'string' ? rawPhone.trim() : '';
    setDelivery({ address, phone });
    console.log(`${address}: ${phone}`);
  };

  return (
    <div className={styles.page}>
      <form className={styles.form} action={handleFormSubmit}>
        <label htmlFor={`${fieldId}-address`}>Address</label>
        <input
          className={styles.input}
          type="text"
          name="address"
          id={`${fieldId}-address`}
        />

        <label htmlFor={`${fieldId}-phone`}>Phone</label>
        <input
          className={styles.input}
          type="tel"
          name="phone"
          id={`${fieldId}-phone`}
        />

        <button className={styles.button} type="submit">
          Place order
        </button>
      </form>
      {delivery && (
        <p>
          Save: {delivery.address} ({delivery.phone})
        </p>
      )}
    </div>
  );
}

export function RadioElementForm() {
  const handleFormSubmit = (formData: FormData) => {
    const delivery = formData.get('delivery') as string;
    console.log('Delivery:', delivery);
  };

  return (
    <div className={styles.page}>
      <form className={styles.form} action={handleFormSubmit}>
        <label>
          <input type="radio" name="delivery" value="pickup" defaultChecked />
          Pickup
        </label>
        <label>
          <input type="radio" name="delivery" value="courier" />
          Courier
        </label>
        <button className={styles.button} type="submit">
          Save
        </button>
      </form>
    </div>
  );
}

export function App() {
  const handleFormSubmit = (formData: FormData) => {
    const restrictions = formData.getAll('restrictions') as string[];
    console.log('Restrictions:', restrictions);
  };

  return (
    <div className={styles.page}>
      <form className={styles.form} action={handleFormSubmit}>
        <label>
          <input type="checkbox" name="restrictions" value="vegan" />
          Vegan
        </label>
        <label>
          <input type="checkbox" name="restrictions" value="gluten-free" />
          Gluten-free
        </label>
        <button className={styles.button} type="submit">
          Save
        </button>
      </form>
    </div>
  );
}

export function CheckBox() {
  const handleFormSubmit = (formData: FormData) => {
    const restrictions = formData.getAll('restrictions') as string[];
    console.log('Restrictions:', restrictions);
  };

  return (
    <div className={styles.page}>
      <form className={styles.form} action={handleFormSubmit}>
        <label>
          <input type="checkbox" name="restrictions" value="vegan" />
          Vegan
        </label>
        <label>
          <input type="checkbox" name="restrictions" value="gluten-free" />
          Gluten-free
        </label>
        <button className={styles.button} type="submit">
          Save
        </button>
      </form>
    </div>
  );
}

export function Select() {
  const handleFormSubmit = (formData: FormData) => {
    const deliveryTime = formData.get('deliveryTime') as string;
    console.log('Time:', deliveryTime);
  };

  return (
    <div className={styles.page}>
      <form className={styles.form} action={handleFormSubmit}>
        <label>
          Delivery time
          <select name="deliveryTime" defaultValue="">
            <option value="" disabled>
              Choose time
            </option>
            <option value="morning">Morning</option>
            <option value="evening">Evening</option>
          </select>
        </label>
        <button className={styles.button} type="submit">
          Save
        </button>
      </form>
    </div>
  );
}

// src/components/App.tsx

export function Comment() {
  const handleFormSubmit = (formData: FormData) => {
    const comment = formData.get('comment') as string;
    console.log('Comment:', comment);
  };

  return (
    <div className={styles.page}>
      <form className={styles.form} action={handleFormSubmit}>
        <label>
          Comment
          <textarea name="comment" defaultValue="Ring the doorbell, please" />
        </label>
        <button className={styles.button} type="submit">
          Save
        </button>
      </form>
    </div>
  );
}
