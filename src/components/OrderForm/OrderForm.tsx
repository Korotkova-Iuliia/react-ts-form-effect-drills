import type { OrderData } from '../../types/orderData';

type OrderFormProps = {
  onOrder: (order: OrderData) => void;
};

export function OrderForm({ onOrder }: OrderFormProps) {
  const handleFormSubmit = (formData: FormData) => {
    const name = formData.get('name') as string;
    const quantity = Number(formData.get('quantity'));

    onOrder({ name, quantity });
  };
  return (
    <form action={handleFormSubmit}>
      <input type="text" name="name" />
      <input type="number" name="quantity" defaultValue={1} min={1} />
      <button   type="submit">
        Place order
      </button>
    </form>
  );
}
