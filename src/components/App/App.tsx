import { useState } from 'react';
import { Toaster } from 'sonner';

import styles from './App.module.css';
import type { OrderData } from '../../types/orderData';
import type { Article } from '../../types/article';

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
import { UseEffectComponent } from '../UseEffect/UseEffect';
import { Modal } from '../ModalComponent/ModalComponent';
import { Form } from '../Form/Form';

import { SearchForm } from '../SearchForm/SearchForm';
import { fetchArticles } from '../../services/articleService';
import { ArticleList } from '../../components/ArticleList/ArticleList';

export function App() {
  //handleSubmit FormData

  // const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
  //   event.preventDefault();
  //   const form = event.currentTarget;

  //   const formData = new FormData(form);
  //   const username = formData.get('username');
  //   console.log('Username:', username);

  //   form.reset();
  // };

  const [isModalOpen, setIsModalOpen] = useState(false);

  const closeModal = () => {
    setIsModalOpen(false);
  };

  // Seach topic
  const [articles, setArticles] = useState<Article[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  const searchArticles = async (topic: string) => {
    setArticles([]);
    setIsLoading(true);
    setIsError(false);
    try {
      const data = await fetchArticles(topic);
      setArticles(data);
    } catch {
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  // Order
  const [order, setOrder] = useState<OrderData | null>(null);
  const placeOrder = (newOrder: OrderData) => {
    setOrder(newOrder);
    console.log('New Order:', newOrder);
  };

  return (
    <div className={styles.page}>
      <Form />
      <>
        <button type="button" onClick={() => setIsModalOpen(true)}>
          Contact us
        </button>
        {isModalOpen && (
          <Modal title="Contact us" onClose={closeModal}>
            <p>Write to hello@example.com and we will reply within a day.</p>
          </Modal>
        )}
      </>
      <>
        <SearchForm onSearch={searchArticles} />
        {isLoading && <p>Loading articles...</p>}
        {isError && <p>Something went wrong...</p>}
        {articles.length > 0 && <ArticleList articles={articles} />}
        <Toaster />
      </>
      <>
        <h1>Tacos With Lime</h1>
        <OrderForm onOrder={placeOrder} />
        {order && (
          <p>
            Thanks, {order.name}! Portions: {order.quantity}
          </p>
        )}
      </>
      <UseEffectComponent />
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
      <Toaster />
    </div>
  );
}
