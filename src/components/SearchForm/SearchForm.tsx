import { toast } from 'sonner';

type SearchFormProps = {
  onSearch: (topic: string) => void;
};

export function SearchForm({ onSearch }: SearchFormProps) {
  const handleFormSubmit = (formData: FormData) => {
    const topic = formData.get('topic') as string;

    if (topic.trim() === '') {
      toast.error('Please enter a search topic');
      return;
    }

    onSearch(topic.trim());
  };

  return (
    <form action={handleFormSubmit}>
      <input type="text" name="topic" />
      <button type="submit">Search</button>
    </form>
  );
}
