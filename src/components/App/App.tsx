import { useState } from 'react';

import styles from './App.module.css';
import type { OrderData } from '../../types/orderData';

import { Promocode } from '../Promocode/Promocode';
import { FormSubscribed } from '../FormSubscribed/FormSubscribed';
import { ActionInForm } from '../ActionInForm/ActionInForm';
import { ChangeNameInForm } from '../ChangeNameInForm/ChangeNameInForm';
import { OrderForm } from '../OrderForm/OrderForm';
import { DeliveryForm } from '../ElementForm/ElementForm';
import { RadioElementForm } from '../ElementForm/ElementForm';
import { CheckBox } from '../ElementForm/ElementForm';
import { Select } from '../ElementForm/ElementForm';
import { Comment } from '../ElementForm/ElementForm';
import { ControlElement } from '../ControlElement/ControlElement';
import { ControlElementName } from '../ControlElementName/ControlElementName';

export function App() {
  const [order, setOrder] = useState<OrderData | null>(null);

  const placeOrder = (newOrder: OrderData) => {
    setOrder(newOrder);
    console.log('New Order:', newOrder);
  };

  return (
    <div className={styles.page}>
      <>
        <h1>Tacos With Lime</h1>
        <OrderForm onOrder={placeOrder} />
        {order && (
          <p>
            Thanks, {order.name}! Portions: {order.quantity}
          </p>
        )}
      </>
      <Promocode />
      <FormSubscribed />
      <ActionInForm />
      <ChangeNameInForm />
      <DeliveryForm />
      <RadioElementForm />
      <CheckBox />
      <Select />
      <Comment />
      <ControlElement />
      <ControlElementName />
    </div>
  );
}
