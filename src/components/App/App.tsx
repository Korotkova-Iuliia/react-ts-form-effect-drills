import './App.module.css';
import styles from './App.module.css';
import { Promocode } from '../Promocode/Promocode';
import { FormSubscribed } from '../FormSubscribed/FormSubscribed';
import { ActionInForm } from '../ActionInForm/ActionInForm';
import { ChangeNameInForm } from '../ChangeNameInForm/ChangeNameInForm';

export function App() {
  return (
    <div className={styles.page}>
      <Promocode />
      <FormSubscribed />
      <ActionInForm />
      <ChangeNameInForm />
    </div>
  );
}
