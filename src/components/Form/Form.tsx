import { useForm } from 'react-hook-form';
type SubscribeFormValues = {
  username: string;
  email: string;
};

export function Form() {
  'use no memo';

  const { register, handleSubmit, reset } = useForm<SubscribeFormValues>({
    defaultValues: {
      username: '',
      email: '',
    },
  });

  const handleFormSubmit = (values: SubscribeFormValues) => {
    console.log(values);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)}>
      <input type="text" {...register('username')} />
      <input type="email" {...register('email')} />
      <button type="submit">Subscribe</button>
    </form>
  );
}
