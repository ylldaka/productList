import "./App.css";
import keyboardImage from "./images/keyboard.png";
import mouseImage from "./images/mouse.png";
import LampImage from "./images/desk-lamp.png";
import phoneImage from "./images/phone.png";
import speakerImage from "./images/speaker.png";

export let products = [
  {
    name: "Keyboard",
    price: 80,
    category: "Tech",
    src: keyboardImage,
  },
  {
    name: "Mouse",
    price: 40,
    category: "Tech",
    src: mouseImage,
  },
  {
    name: "Lamp",
    price: 25,
    category: "Home",
    src: LampImage,
  },
  {
    name: "Phone",
    price: 299,
    category: "Tech",
    src: phoneImage,
  },
  {
    name: "Speaker",
    price: 45,
    category: "Audio",
    src: speakerImage,
  },
];
export default function ProductList({ array }) {
  return (
    <>
      <h1>Our Products</h1>
      <div className="card">
        {array.map((product) => {
          return (
            <div>
              <div className="imagediv">
                <img src={product.src} />
              </div>
              <h2>{product.name}</h2>
              <p className="category">{product.category}</p>
              <div className="price">&euro; {product.price}</div>
            </div>
          );
        })}
      </div>
    </>
  );
}
