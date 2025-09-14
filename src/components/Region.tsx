import { FormEvent, useState } from 'react';
import { useRegion } from '../api/features/hooks/useRegion';

const Region = () => {
  const [name, setName] = useState<string>('');
  const [update, setUpdate] = useState<any>(null);
  const { getRegion, createRegion, deleteRegion, updateRegion } = useRegion();
  const { data } = getRegion;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (update) {
      const body = { name };
      updateRegion.mutate(
        { body, id: update?.id },
        {
          onSuccess: () => {
            setUpdate(null);
          },
        },
      );
    } else {
      createRegion.mutate({ name });
    }
  };

  const handleUpdate = (item: any) => {
    console.log(item);
    setUpdate(item);
    setName(item.name);
  };

  return (
    <div>
      <h2>Regions</h2>

      <form onSubmit={handleSubmit} action="">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button>Submit</button>
      </form>

      <ul>
        {data?.data.map((item: any) => (
          <div key={item.id}>
            <li>{item.name}</li>
            <button onClick={() => deleteRegion.mutate(item.id)}>Delete</button>
            <button onClick={() => handleUpdate(item)}>Update</button>
          </div>
        ))}
      </ul>
    </div>
  );
};

export default Region;
