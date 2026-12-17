import { useState } from 'react';

export function ControlElement() {
  const [username, setUsername] = useState('');

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setUsername(event.currentTarget.value);
  };

  return (
    <div>
      <input type="text" value={username} onChange={handleChange} />
      <p>{username.length}/20</p>
    </div>
  );
}
