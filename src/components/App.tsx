import Alert from "./Alert";
import Button from "./Button";
import Product from "./Product";

const isOnline = true;
const userScore = 85;

interface Book {
  id: string;
  name: string;
}

const books: Book[] = [
  { id: "id-1", name: "JS for beginners" },
  { id: "id-2", name: "React basics" },
  { id: "id-3", name: "React Query overview" },
];

export default function App() {
  return (
    <>
      <Button variant="primary" text="Login" />
      <Button variant="secondary" text="Follow" />
      <hr />
      <Alert message="Would you like to browse our recommended products?" />
      <Alert
        type="success"
        message="Payment received, thank you for your purchase"
      />
      <Alert
        type="error"
        message="Payment received, thank you for your purchase"
      />
      <hr />
      {[1, 2, 3].map((item) => (
        <p>{item}</p>
      ))}
      <hr />
      <div>
        <h1>Books of the week</h1>
        <ul>
          {books.map((book) => (
            <li key={book.id}>{book.name}</li>
          ))}
        </ul>
      </div>
      <hr />
      {userScore > 80 ? (
        <>
          <p>You have {userScore} unread messages</p>
          <p>Check your inbox to read them!</p>
          <button>Open inbox</button>
        </>
      ) : (
        <p>No unread messages</p>
      )}
      <hr />
      {isOnline && <p>User is Online</p>}
      <hr />
      <h1>Best selling</h1>
      <Product
        name="Tacos With Lime"
        imgUrl="https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?w=240"
        price={10.99}
      />
      <Product
        name="Fries and Burger"
        imgUrl="https://images.pexels.com/photos/70497/pexels-photo-70497.jpeg?w=240"
        price={14.44}
      />
    </>
  );
}
