import { useEffect, useState } from 'react';

const fetchPerson = async (personId: number) => {
  const res = await fetch(`https://swapi.info/api/people/${personId}`);
  if (!res.ok) {
    throw new Error(`Reques faild ${res.status}`);
  }
  const data = await res.json();
  return data;
};
export function UseEffectComponent() {
  const [personId, setPersonId] = useState(1);
  const [person, setPerson] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    const fetchData = async (): Promise<void> => {
      setIsLoading(true);
      setIsError(false);
      try {
        const data = await fetchPerson(personId);
        setPerson(data);
      } catch {
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [personId]);

  //   useEffect(() => {
  //     fetch(`https://swapi.info/api/people/${personId}`)
  //       .then((res) => res.json())
  //       .then((data) => setPerson(data));
  //   }, [personId]);

  console.log('App rendered!');

  return (
    <>
      <h2>Person ID: {personId}</h2>
      <button onClick={() => setPersonId(personId + 1)}>
        Get next character
      </button>
      {isLoading && <p>Loading...</p>}
      {isError && <p>Something went wrong. Please try again.</p>}
      {person && <pre>{JSON.stringify(person, null, 2)}</pre>}
    </>
  );
}
