import { useFruit } from '../api/features/hooks/useFruit';
import './style.css';

const Fruit = () => {
  const { getFruit } = useFruit();
  const { data } = getFruit;

  return (
    <div>
      <h3>Fruits</h3>
      <div className="container">
        {data?.data?.map((item: any) => (
          <div className="card" key={item.id}>
            <div className="image-class">
              <img width={150} src={item.img} alt="" />
            </div>
            <div>
              <h3>{item.name}</h3>
              <strong>$ {item.price}</strong>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Fruit;
